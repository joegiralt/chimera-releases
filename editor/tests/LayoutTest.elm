-- SPDX-License-Identifier: GPL-3.0-or-later


module LayoutTest exposing (suite)

import Addr
import Dict exposing (Dict)
import Expect
import Fixture
import Layout.Mixer as Mixer
import Layout.Page
import Layout.Shared as Shared exposing (Module)
import Protocol exposing (VariantName)
import Schema exposing (Schema)
import Set exposing (Set)
import Test exposing (Test, describe, test)
import Ui.Chip as Chip
import Ui.Pad as Pad
import Ui.PadStrip exposing (Tab(..))
import Unit exposing (Engine(..))
import View.EnginePage as EnginePage
import Wire exposing (addr)


{-| The engines with a page, and the views each has.
-}
paged : List Engine
paged =
    [ Algo, Va, Modal, Tape, Drum ]


views : Engine -> List Tab
views e =
    case e of
        Drum ->
            Kit :: List.map PadTab Pad.all

        Algo ->
            [ Kit ]

        Va ->
            [ Kit ]

        Modal ->
            [ Kit ]

        Tape ->
            [ Kit ]


described : Schema -> Set String
described sch =
    Schema.pages sch
        |> List.concatMap (.panels >> List.concatMap (.params >> List.map (.addr >> Addr.key)))
        |> Set.fromList


placed : List Module -> List String
placed =
    List.concatMap (Shared.addresses >> List.map Addr.key)


{-| Every variant of every panel, one Sound each: a panel shows its first
variant unless this Sound picks another.
-}
sounds : Schema -> List (Dict String VariantName)
sounds sch =
    let
        variants : Dict String (List VariantName)
        variants =
            Schema.pages sch
                |> List.concatMap .panels
                |> List.filterMap (\pn -> pn.variant |> Maybe.map (Tuple.pair pn.name))
                |> List.foldl (\( name, v ) -> Dict.update name (\vs -> Just (Maybe.withDefault [] vs ++ [ v ]))) Dict.empty

        deepest : Int
        deepest =
            Dict.values variants |> List.map List.length |> List.maximum |> Maybe.withDefault 1
    in
    List.range 0 (deepest - 1)
        |> List.map (\k -> Dict.toList variants |> List.filterMap (\( n, vs ) -> List.drop (modBy (List.length vs) k) vs |> List.head |> Maybe.map (Tuple.pair n)) |> Dict.fromList)


dupes : List String -> List String
dupes xs =
    xs
        |> List.foldl
            (\x ( seen, out ) ->
                if Set.member x seen then
                    ( seen, x :: out )

                else
                    ( Set.insert x seen, out )
            )
            ( Set.empty, [] )
        |> Tuple.second


withExtra : Schema
withExtra =
    [ "page 0 ALG of 1", "panel ALG -", "param ALGO.MORPH \"MORPH\" cont lin 0 127 1 0 m", "param ALGO.NEW \"NEW\" cont lin 0 1 1 0 -" ]
        |> List.foldl
            (\raw s ->
                case Protocol.parse raw of
                    Protocol.Answer a ->
                        Schema.add a s

                    Protocol.Ok_ _ ->
                        s

                    Protocol.OkMore _ ->
                        s

                    Protocol.Queued ->
                        s

                    Protocol.Err_ _ ->
                        s

                    Protocol.SetRefused _ _ ->
                        s

                    Protocol.SinceTooLarge ->
                        s

                    Protocol.Unknown ->
                        s
            )
            Schema.empty


shownLabels : Engine -> List ( String, String ) -> String -> List ( String, String )
shownLabels e =
    shownIn e Kit


shownIn : Engine -> Tab -> List ( String, String ) -> String -> List ( String, String )
shownIn e tab vs title =
    let
        items : List Shared.Item
        items =
            Shared.active (Fixture.schemaFor e) (Dict.fromList (List.filterMap (\( n, v ) -> Protocol.variantName v |> Maybe.map (Tuple.pair n)) vs))
    in
    (EnginePage.layout e tab).shown
        |> List.filter (\m -> Shared.title m == title)
        |> List.concatMap (Shared.fill (Shared.index items) >> List.concatMap Tuple.second)
        |> List.map (\( i, _ ) -> ( Addr.key i.param.addr, i.label ))


suite : Test
suite =
    describe "the engine pages' layouts"
        [ describe "against each engine's own schema"
            (List.concatMap
                (\e ->
                    let
                        name : String
                        name =
                            Unit.engineName e
                    in
                    [ test (name ++ " places every described address in some view") <|
                        \_ ->
                            Set.diff (described (Fixture.schemaFor e)) (Set.fromList (placed (EnginePage.layout e Kit).every))
                                |> Set.toList
                                |> Expect.equal []
                    , test (name ++ " places no address twice in a view") <|
                        \_ ->
                            views e
                                |> List.concatMap (\v -> dupes (placed (EnginePage.layout e v).shown))
                                |> Expect.equal []
                    , test (name ++ " shows each view's modules among every module") <|
                        \_ ->
                            views e
                                |> List.concatMap (\v -> placed (EnginePage.layout e v).shown)
                                |> List.filter (\a -> not (List.member a (placed (EnginePage.layout e Kit).every)))
                                |> Expect.equal []
                    , test (name ++ " leaves nothing to OTHER in any Sound") <|
                        \_ ->
                            let
                                sch : Schema
                                sch =
                                    Fixture.schemaFor e
                            in
                            sounds sch
                                |> List.concatMap (\v -> EnginePage.other (Shared.active sch v) (EnginePage.layout e Kit).every)
                                |> List.map (.param >> .addr >> Addr.key)
                                |> Expect.equal []
                    ]
                )
                paged
            )
        , describe "every word a layout names builds an address"
            (List.map
                (\e ->
                    test (Unit.engineName e) <|
                        \_ ->
                            (EnginePage.layout e Kit).every
                                |> List.concatMap Shared.unbuilt
                                |> Expect.equal []
                )
                paged
            )
        , test "a_word_the_unit_has_none_of_is_named_not_dropped" <|
            \_ ->
                Shared.module_ Chip.Mod "TEST"
                    |> Shared.withHeader [ Addr.named Addr.Kit "kind" ]
                    |> Shared.withGroups [ Shared.group "" [ Shared.knob (Addr.named Addr.Kit "TONAL"), Shared.knob (Addr.named Addr.Kit "A B") ] ]
                    |> (\m -> ( Shared.unbuilt m, List.map Addr.key (Shared.addresses m) ))
                    |> Expect.equal ( [ "KIT.kind", "KIT.A B" ], [ "KIT.TONAL" ] )
        , test "drums_kit_view_holds_the_parts_mod_matrix_as_each_pad_view_does" <|
            \_ ->
                ( (EnginePage.layout Drum Kit).shown |> List.filter (Shared.extras >> List.member Shared.PartMatrix) |> List.length
                , (EnginePage.layout Drum (PadTab Pad.Pad3)).shown |> List.filter (Shared.extras >> List.member Shared.PartMatrix) |> List.length
                )
                    |> Expect.equal ( 1, 1 )
        , test "the_mixer_desk_is_the_units_description" <|
            \_ ->
                let
                    d : Mixer.Desk
                    d =
                        Mixer.desk Fixture.mixerSchema

                    p1 : List Mixer.Strip
                    p1 =
                        List.filter (\st -> st.key == "PART1") d.strips
                in
                Expect.all
                    [ \_ -> Expect.equal [ "P1", "P2", "P3", "P4", "P5", "P6" ] (List.map .title d.strips)
                    , \_ -> Expect.equal [ "CHORUS", "DELAY", "REVERB", "OUT" ] (List.map .title d.effects)
                    , \_ -> Expect.equal [ Just "PART1.LEVEL" ] (List.map (.level >> Maybe.map Addr.key) p1)
                    , \_ -> Expect.equal [ Just "PART1.PAN" ] (List.map (.pan >> Maybe.map Addr.key) p1)
                    , \_ -> Expect.equal [ [ ( "PART1_SND.SEND1", Just "CHORUS" ), ( "PART1_SND.SEND2", Just "DELAY" ), ( "PART1_SND.SEND3", Just "REVERB" ) ] ] (List.map (.sends >> List.map (\x -> ( Addr.key x.addr, x.effect ))) p1)
                    , \_ -> Expect.equal [ [ "PART1.TILT", "PART1.LO_CUT", "PART1.ROLE" ] ] (List.map (.eq >> List.map Addr.key) p1)
                    , \_ -> Expect.equal (Just (Just "COMP.VOL")) (d.master |> Maybe.map (.level >> Maybe.map Addr.key))
                    ]
                    ()
        , test "a_layout_never_names_an_address_no_engine_describes" <|
            \_ ->
                let
                    any : Set String
                    any =
                        List.foldl (\e -> Set.union (described (Fixture.schemaFor e))) Set.empty Unit.allEngines
                in
                paged
                    |> List.concatMap (\e -> placed (EnginePage.layout e Kit).every)
                    |> List.filter (\a -> not (Set.member a any))
                    |> Expect.equal []
        , describe "each engine's INIT leaves nothing to OTHER"
            (List.map
                (\e ->
                    test (Unit.engineName e) <|
                        \_ ->
                            EnginePage.other (Shared.active (Fixture.schemaFor e) (Fixture.initVariants e)) (EnginePage.layout e Kit).every
                                |> List.map (.param >> .addr >> Addr.key)
                                |> Expect.equal []
                )
                paged
            )
        , test "the_init_fixtures_name_variants_their_schemas_describe" <|
            \_ ->
                paged
                    |> List.concatMap
                        (\e ->
                            let
                                sch : Schema
                                sch =
                                    Fixture.schemaFor e

                                known : Set ( String, String )
                                known =
                                    Schema.pages sch |> List.concatMap .panels |> List.filterMap (\pn -> pn.variant |> Maybe.map (\v -> ( pn.name, Protocol.variantText v ))) |> Set.fromList
                            in
                            Fixture.initVariants e |> Dict.toList |> List.map (Tuple.mapSecond Protocol.variantText) |> List.filter (\nv -> not (Set.member nv known))
                        )
                    |> Expect.equal []
        , describe "every screen a layout draws is a page its engine describes"
            (List.map
                (\e ->
                    test (Unit.engineName e) <|
                        \_ ->
                            let
                                sch : Schema
                                sch =
                                    Fixture.schemaFor e
                            in
                            views e
                                |> List.concatMap (\v -> (EnginePage.layout e v).shown)
                                |> List.filterMap Shared.screen
                                |> List.map Shared.screenPage
                                |> List.filter (\pg -> Layout.Page.resolve pg sch == Nothing)
                                |> List.map Layout.Page.label
                                |> Expect.equal []
                )
                paged
            )
        , describe "every variant panel names the selector that picks it"
            (List.map
                (\e ->
                    test (Unit.engineName e) <|
                        \_ ->
                            let
                                sch : Schema
                                sch =
                                    Fixture.schemaFor e
                            in
                            Schema.pages sch
                                |> List.concatMap .panels
                                |> List.filter (\pn -> pn.variant /= Nothing)
                                |> List.map .name
                                |> List.filter (\n -> Layout.Page.variantSelector n |> Maybe.andThen (\a -> Schema.param a sch) |> (==) Nothing)
                                |> Set.fromList
                                |> Set.toList
                                |> Expect.equal []
                )
                paged
            )
        , test "an_item_is_placed_in_the_module_that_holds_it" <|
            \_ ->
                Shared.active (Fixture.schemaFor Algo) Dict.empty
                    |> List.filter (\i -> Addr.key i.param.addr == "ALGO.MORPH")
                    |> List.map
                        (\i ->
                            case Shared.place (EnginePage.layout Algo Kit).every i of
                                Shared.Placed m ->
                                    Shared.title m

                                Shared.Unplaced ->
                                    "OTHER"
                        )
                    |> Expect.equal [ "ALGORITHM" ]
        , test "every_chip_has_its_own_word" <|
            \_ ->
                Set.size (Set.fromList (List.map Chip.label Chip.all)) |> Expect.equal (List.length Chip.all)
        , test "a_param_the_layout_lacks_lands_in_other" <|
            \_ ->
                EnginePage.other (Shared.active withExtra Dict.empty) (EnginePage.layout Algo Kit).every
                    |> List.map (.param >> .addr)
                    |> Expect.equal [ addr "ALGO.NEW" ]
        , describe "variants are followed"
            [ test "an_operators_formant_band_shows_only_while_its_wave_is_formant" <|
                \_ ->
                    ( shownLabels Algo [ ( "OP1", "FORMANT" ) ] "OP 1" |> List.member ( "OP_A.SKIRT", "SKIRT" )
                    , shownLabels Algo [ ( "OP1", "TABLE" ) ] "OP 1" |> List.map Tuple.first |> List.member "OP_A.SKIRT"
                    )
                        |> Expect.equal ( True, False )
            , test "the_variant_panel_names_the_control" <|
                \_ ->
                    ( shownLabels Algo [ ( "FILTER", "SEM" ) ] "FILTER" |> List.filter (\( a, _ ) -> a == "FILTER.MODE" || a == "FILTER.MORPH")
                    , shownLabels Algo [ ( "FILTER", "CLEAN" ) ] "FILTER" |> List.filter (\( a, _ ) -> a == "FILTER.MODE" || a == "FILTER.MORPH")
                    )
                        |> Expect.equal ( [ ( "FILTER.MODE", "OUTPUT" ), ( "FILTER.MORPH", "MODE" ) ], [ ( "FILTER.MODE", "MODE" ) ] )
            , test "an_envelope_shows_its_types_stages" <|
                \_ ->
                    ( shownLabels Algo [ ( "ENV1", "A-FAST" ) ] "ENVELOPE 1" |> List.map Tuple.second
                    , shownLabels Algo [ ( "ENV1", "B-LFO" ) ] "ENVELOPE 1" |> List.map Tuple.second
                    )
                        |> Expect.equal ( [ "ATTACK", "HOLD", "DECAY", "SUSTAIN", "RELEASE", "E1 SPEED", "E1 HOLD" ], [ "RATE", "PHASE", "TILT", "MODE", "FORM", "E1 SPEED", "E1 HOLD" ] )
            ]
        , test "the_va_page_is_in_v6s_order" <|
            \_ ->
                (EnginePage.layout Va Kit).shown
                    |> List.map Shared.title
                    |> Expect.equal [ "OSC 1", "OSC 2", "MODE", "MIXER", "FILTER", "FILTER MOD", "VOICE FX", "AMP · OUT", "ENVELOPE 1", "ENVELOPE 2", "ENVELOPE 3", "LFO 1", "LFO 2", "LFO 3", "PITCH", "MOD" ]
        , test "the_modal_page_is_in_v6s_order" <|
            \_ ->
                (EnginePage.layout Modal Kit).shown
                    |> List.map Shared.title
                    |> Expect.equal [ "RESONATOR", "EXCITER", "MODAL-2", "PITCH", "FILTER", "FILTER MOD", "VOICE FX", "AMP · OUT", "ENVELOPE 1", "ENVELOPE 2", "ENVELOPE 3", "LFO 1", "LFO 2", "LFO 3", "MOD" ]
        , test "the_tape_page_is_in_v6s_order" <|
            \_ ->
                (EnginePage.layout Tape Kit).shown
                    |> List.map Shared.title
                    |> Expect.equal [ "SOURCE", "DECK", "MACHINE", "PITCH", "FILTER", "FILTER MOD", "VOICE FX", "AMP · OUT", "ENVELOPE 1", "ENVELOPE 2", "ENVELOPE 3", "LFO 1", "LFO 2", "LFO 3", "MOD" ]
        , test "the_resonators_model_picks_the_exciters_controls" <|
            \_ ->
                ( shownLabels Modal [ ( "RESONATOR", "BOWED" ) ] "EXCITER" |> List.map Tuple.second
                , shownLabels Modal [ ( "RESONATOR", "BANK" ) ] "EXCITER" |> List.map Tuple.second
                , shownLabels Modal [ ( "RESONATOR", "BOWED" ) ] "MODAL-2"
                )
                    |> Expect.equal ( [ "FORCE", "SPEED" ], [ "EXCITE", "BURST" ], [] )
        , test "a_tape_machine_names_its_own_controls" <|
            \_ ->
                ( shownLabels Tape [ ( "MACHINE", "SCRUB" ) ] "DECK" |> List.map Tuple.second
                , shownLabels Tape [ ( "MACHINE", "WAVE" ) ] "DECK" |> List.map Tuple.second
                )
                    |> Expect.equal ( [ "FINGER", "SPEED", "LENGTH", "DRAG", "XFADE" ], [ "FRAME", "SCAN", "RANGE" ] )
        , test "the_tape_source_is_shown_and_never_a_control" <|
            \_ ->
                (EnginePage.layout Tape Kit).shown
                    |> List.filter (\m -> Shared.title m == "SOURCE")
                    |> List.concatMap Shared.extras
                    |> List.member Shared.SourceText
                    |> Expect.equal True
        , describe "DRUM mirrors the box"
            [ test "the_kit_view_is_the_pads_then_the_whole_kits_voice" <|
                \_ ->
                    (EnginePage.layout Drum Kit).shown
                        |> List.map Shared.title
                        |> Expect.equal [ "PADS 1–6", "PADS 7–12", "VOICE FX", "OUT", "FILTER MOD", "ENVELOPE 1", "ENVELOPE 2", "ENVELOPE 3", "LFO 1", "LFO 2", "LFO 3", "MOD" ]
            , test "a_pad_view_is_that_pads_voice_then_mod" <|
                \_ ->
                    (EnginePage.layout Drum (PadTab Pad.Pad3)).shown
                        |> List.map Shared.title
                        |> Expect.equal [ "PAD", "MACHINE", "FILTER", "AMP", "PITCH ENV", "PITCH LFO", "ROUTE 1–4", "MOD" ]
            , test "a_pad_view_places_only_that_pads_addresses" <|
                \_ ->
                    (EnginePage.layout Drum (PadTab Pad.Pad3)).shown
                        |> placed
                        |> List.filter (\a -> not (String.startsWith "PAD3." a || String.startsWith "PAD3_" a))
                        |> Expect.equal []
            , test "the_kit_view_holds_every_pads_level_and_the_kits_tonal_and_variety" <|
                \_ ->
                    (EnginePage.layout Drum Kit).shown
                        |> placed
                        |> (\keys -> List.all (\key -> List.member key keys) ("KIT.TONAL" :: "KIT.VARIETY" :: List.map (\pad -> "PAD" ++ String.fromInt (Pad.number pad) ++ ".LEVEL") Pad.all))
                        |> Expect.equal True
            , test "a_pads_routes_are_its_bay" <|
                \_ ->
                    (EnginePage.layout Drum (PadTab Pad.Pad7)).shown
                        |> List.filter (\m -> Shared.title m == "ROUTE 1–4")
                        |> List.concatMap Shared.addresses
                        |> List.map Addr.key
                        |> List.sort
                        |> Expect.equal (List.sort (List.concatMap (\k -> List.map (\f -> "PAD7_RT" ++ String.fromInt k ++ "." ++ f) [ "SOURCE", "DEST", "AMOUNT" ]) (List.range 1 4)))
            , test "a_pads_keys_hold_its_variety" <|
                \_ ->
                    shownIn Drum (PadTab Pad.Pad5) [] "PAD"
                        |> List.filter (\( key, _ ) -> key == "PAD5.VARIETY")
                        |> Expect.equal [ ( "PAD5.VARIETY", "VARIETY" ) ]
            , test "a_nimble_machine_names_its_knobs_and_leaves_out_the_ones_it_has_not" <|
                \_ ->
                    shownIn Drum (PadTab Pad.Pad3) [ ( "PAD3_MCH", "NIMBLE-CLAP" ) ] "MACHINE"
                        |> List.map Tuple.second
                        |> Expect.equal [ "TONE", "DECAY", "CLAPS", "SPREAD", "TAIL", "Q", "BURST" ]
            , test "nimble_bell_names_its_knobs" <|
                \_ ->
                    shownIn Drum (PadTab Pad.Pad11) [ ( "PAD11_MCH", "NIMBLE-BELL" ) ] "MACHINE"
                        |> List.map Tuple.second
                        |> Expect.equal [ "PITCH", "DECAY", "STRIKE", "TAIL", "TONE", "RES", "SPREAD" ]
            , test "the_init_kit_is_nimble_with_bell_on_pad_11" <|
                \_ ->
                    Fixture.initVariants Drum
                        |> Dict.toList
                        |> List.filter (\( panel, _ ) -> String.endsWith "_MCH" panel)
                        |> List.map (\( panel, variant ) -> ( panel, Protocol.variantText variant ))
                        |> List.sort
                        |> Expect.equal
                            (List.sort
                                (List.indexedMap (\idx machine -> ( "PAD" ++ String.fromInt (idx + 1) ++ "_MCH", "NIMBLE-" ++ machine ))
                                    [ "BD", "SD", "RIM", "CLAP", "TOM", "TOM", "TOM", "HAT", "HAT", "HAT", "BELL", "HAT" ]
                                )
                            )
            , test "the_machine_names_its_knobs" <|
                \_ ->
                    shownIn Drum (PadTab Pad.Pad3) [ ( "PAD3_MCH", "TONE-SNARE" ) ] "MACHINE"
                        |> List.take 3
                        |> Expect.equal [ ( "PAD3.KNOB_A", "PITCH" ), ( "PAD3.KNOB_B", "DECAY" ), ( "PAD3.KNOB_C", "BUMP" ) ]
            ]
        , test "the_algo_page_is_in_v6s_order" <|
            \_ ->
                (EnginePage.layout Algo Kit).shown
                    |> List.map Shared.title
                    |> Expect.equal [ "ALGORITHM", "PITCH", "OP 1", "OP 2", "OP 3", "OP 4", "OP 5", "OP 6", "FILTER", "FILTER MOD", "VOICE FX", "AMP · OUT", "ENVELOPE 1", "ENVELOPE 2", "ENVELOPE 3", "LFO 1", "LFO 2", "LFO 3", "MOD" ]
        ]
