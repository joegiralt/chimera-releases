-- SPDX-License-Identifier: GPL-3.0-or-later


module TapeCardTest exposing (suite)

import Dict exposing (Dict)
import Expect
import Fuzz exposing (Fuzzer)
import Html.Attributes as Attr
import Json.Encode as E
import Tape.Card as Card exposing (Card(..), CardHand(..), Entry, Factory(..), KeepReason(..), ListFailure(..), Listed(..), LsError(..), Note(..), RmError(..))
import Tape.Card.Step as CardStep
import Tape.Reply as Reply exposing (Reply(..))
import Tape.Report as Report exposing (Stem)
import Tape.Settings as Settings
import Tape.Step as Step
import Tape.Types exposing (Console(..), Dropped(..), Event(..), Hand(..), Js(..), Link(..), Model(..), Msg(..), Playback(..), Request(..), Stage(..), Work(..))
import Tape.View
import Tape.Wire as Wire
import Test exposing (Test, describe, fuzz, test)
import Test.Html.Query as Query
import Test.Html.Selector as Sel
import Ui.Page as Page
import Ui.Tokens as Tokens


{-| A stem the test spells; one it misspells is 00000000, and its test fails.
-}
stemOf : String -> Stem
stemOf digits =
    case Report.stemFrom digits of
        Just stem ->
            stem

        Nothing ->
            stemOf "00000000"


sine : Entry
sine =
    { stem = stemOf "E90B6618", bytes = 24123 }


mine : Entry
mine =
    { stem = stemOf "8266E80B", bytes = 600000 }


factoryNames : Dict String String
factoryNames =
    Dict.fromList [ ( "E90B6618", "SINE C4" ) ]


{-| The panel open on a linked unit, the factory set known, the card unread.
-}
open : Factory -> Model
open factory =
    Model { stage = Empty Fresh, link = Linked, console = Idle, tick = 0, drains = 0, card = NotRead, factory = factory, sent = Dict.empty }


{-| Lines from the unit, one after another, each with what it asked.
-}
lines : List String -> Model -> ( Model, List (List Request) )
lines said start =
    List.foldl
        (\line ( model, asked ) ->
            let
                ( next, reqs ) =
                    Step.step (Line (Reply.parse line)) model
            in
            ( next, asked ++ [ reqs ] )
        )
        ( start, [] )
        said


{-| The panel opened on a linked unit, the console settled: `ls tapes` out.
-}
begun : Factory -> ( Model, List Request )
begun factory =
    Step.step (Begun True) (open factory) |> Tuple.first |> Step.drainOver 1


{-| The card listed: the factory sine and an imported source.
-}
listed : Factory -> Model
listed factory =
    begun factory
        |> Tuple.first
        |> lines [ "E90B6618.SRC 24123", "8266E80B.SRC 600000", "OK" ]
        |> Tuple.first


cardOf : Model -> Card
cardOf (Model fields) =
    fields.card


consoleOf : Model -> Console
consoleOf (Model fields) =
    fields.console


onCard : CardHand -> Model -> ( Model, List Request )
onCard cardHand =
    Step.hand (OnCard cardHand)


{-| DELETE asked and confirmed on the imported source.
-}
deleting : Model -> ( Model, List Request )
deleting model =
    onCard (AskDelete mine.stem) model |> Tuple.first |> onCard ConfirmDelete


lsLines : Fuzzer String
lsLines =
    Fuzz.oneOf
        [ Fuzz.oneOfValues [ "E90B6618.SRC 24123", "e90b6618.SRC 1", "E90B661G.SRC 1", "E90B6618.SRC -1", "E90B6618.SRC", "NOTES.TXT 12", "E90B6618.SRC 99999999999", "OK", "ERR ls: FILE NOT FOUND", "ERR rm: the open project uses it", "" ]
        , Fuzz.string
        , Fuzz.map2 (\name size -> name ++ ".SRC " ++ size) Fuzz.string Fuzz.string
        , Fuzz.map (\why -> "ERR rm: " ++ why) Fuzz.string
        ]


viewOf : Model -> Query.Single Msg
viewOf model =
    Tape.View.view (\_ -> Hand Close) identity (Page.init Tokens.Day) model |> Query.fromHtml


suite : Test
suite =
    describe "TAPE import: the card's sources"
        [ describe "the unit's lines"
            [ test "ls tapes and rm, each answer parsed" <|
                \_ ->
                    List.map Reply.parse
                        [ "E90B6618.SRC 24123"
                        , "NOTES.TXT 12"
                        , "E90B661G.SRC 1"
                        , "E90B6618.SRC -1"
                        , "E90B6618.SRC"
                        , "ERR ls: FILE NOT FOUND"
                        , "ERR ls: card fault"
                        , "ERR rm: the open project uses it"
                        , "ERR rm: not found"
                        , "ERR rm: card full"
                        , "ERR rm is not in this build"
                        , "ERR rm takes /CHIMERA/SOUNDS/S#######"
                        ]
                        |> Expect.equal
                            [ LsLine (SourceFile sine)
                            , LsLine OtherFile
                            , LsLine OtherFile
                            , Unexpected "E90B6618.SRC -1"
                            , Unexpected "E90B6618.SRC"
                            , LsRefused NoFolder
                            , LsRefused (LsOther "card fault")
                            , RmRefused (Refusal InUse)
                            , RmRefused NotFound
                            , RmRefused (Refusal (RmOther "card full"))
                            , RmRefused (Refusal RmNotInBuild)
                            , RmRefused (Refusal RmUsage)
                            ]
            , fuzz lsLines "any line parses; a source's line is exactly `<8 hex>.SRC <digits>` (the hex in either case)" <|
                \line ->
                    case Reply.parse line of
                        LsLine (SourceFile entry) ->
                            Expect.all
                                [ \_ -> String.words (String.toUpper line) |> Expect.equal [ Report.stemText entry.stem ++ ".SRC", String.fromInt entry.bytes ]
                                , \_ -> entry.bytes |> Expect.atLeast 0
                                ]
                                ()

                        _ ->
                            Expect.pass
            ]
        , describe "the factory list"
            [ test "a CRC and a name a line, blank lines let by" <|
                \_ ->
                    Card.parseFactory "E90B6618 SINE C4\n\n0badf00d PIANO 2\nEND 2\n"
                        |> Expect.equal (Ok (Dict.fromList [ ( "E90B6618", "SINE C4" ), ( "0BADF00D", "PIANO 2" ) ]))
            , test "a line without a name, or not a CRC: the whole list refused" <|
                \_ ->
                    List.map Card.parseFactory [ "E90B6618\nEND 1", "E90B661 SINE\nEND 1", "E90B6618SINE\nEND 1", "SINE E90B6618\nEND 1", "E90B6618 A\nE90B6618 B\nEND 2" ]
                        |> List.map (Result.toMaybe >> (==) Nothing)
                        |> Expect.equal [ True, True, True, True, True ]
            , fuzz Fuzz.string "any text: a list whose every key is a CRC, or refused" <|
                \text ->
                    case Card.parseFactory text of
                        Ok names ->
                            Dict.keys names |> List.all (\key -> Report.stemFrom key |> Maybe.map Report.stemText |> (==) (Just key)) |> Expect.equal True

                        Err _ ->
                            Expect.pass
            , test "tape.js's factory answers" <|
                \_ ->
                    List.map Wire.decode
                        [ E.object [ ( "op", E.string "factory" ), ( "text", E.string "E90B6618 SINE C4\nEND 1\n" ) ]
                        , E.object [ ( "op", E.string "factory" ), ( "missing", E.string "factory-tapes.txt: 404" ) ]
                        ]
                        |> Expect.equal [ FactoryRead (Ok factoryNames), FactoryRead (Err "factory-tapes.txt: 404") ]
            ]
        , describe "listing"
            [ test "opened with a link: the console settles, then ls tapes, awaited" <|
                \_ ->
                    ( Step.step (Begun True) (open FactoryPending) |> Tuple.mapFirst consoleOf
                    , begun FactoryPending |> Tuple.mapFirst consoleOf
                    )
                        |> Expect.equal ( ( Settling 1, [ AwaitSettle 1 ] ), ( Listing 2 [], [ ToJs (SendLine "ls tapes"), AwaitCard 2 ] ) )
            , test "a line on its way to the editor when the panel took the link: dropped, the settling begun again; an older wait does nothing" <|
                \_ ->
                    let
                        ( settling, _ ) =
                            Step.step (Begun True) (open FactoryPending)

                        ( again, asked ) =
                            Step.step (Line (Reply.parse "OK 9")) settling
                    in
                    ( ( consoleOf again, asked ), Step.drainOver 1 again, Step.drainOver 2 again |> Tuple.mapFirst consoleOf )
                        |> Expect.equal ( ( Settling 2, [ AwaitSettle 2 ] ), ( again, [] ), ( Listing 3 [], [ ToJs (SendLine "ls tapes"), AwaitCard 3 ] ) )
            , test "opened without one: nothing asked" <|
                \_ ->
                    Step.step (Begun False) (open FactoryPending) |> Tuple.second |> Expect.equal []
            , test "its lines, then OK: the list, in the unit's order; another file skipped" <|
                \_ ->
                    begun FactoryPending
                        |> Tuple.first
                        |> lines [ "E90B6618.SRC 24123", "NOTES.TXT 3", "8266E80B.SRC 600000", "OK" ]
                        |> Tuple.first
                        |> (\model -> ( cardOf model, consoleOf model ))
                        |> Expect.equal ( Read [ sine, mine ] Calm, Idle )
            , test "no TAPES folder yet: no sources" <|
                \_ ->
                    begun FactoryPending |> Tuple.first |> lines [ "ERR ls: FILE NOT FOUND" ] |> Tuple.first |> cardOf |> Expect.equal (Read [] Calm)
            , test "busy, out of turn, garbled, refused: the listing ends, said" <|
                \_ ->
                    let
                        asking : Model
                        asking =
                            begun FactoryPending |> Tuple.first
                    in
                    [ lines [ "ERR busy" ] asking |> Tuple.first
                    , lines [ "E90B6618.SRC 24123", "READY" ] asking |> Tuple.first
                    , Step.step (Garbled "no such op: x") asking |> Tuple.first
                    , lines [ "ERR ls: card fault" ] asking |> Tuple.first
                    ]
                        |> List.map (\model -> ( cardOf model, consoleOf model ))
                        |> Expect.equal
                            [ ( ReadFailed ListBusy, Idle )
                            , ( ReadFailed (ListOutOfTurn "READY"), Resyncing )
                            , ( ReadFailed (ListOutOfTurn "no such op: x"), Resyncing )
                            , ( ReadFailed (ListRefused "card fault"), Idle )
                            ]
            , test "no answer: the newest wait ends it; an older one does nothing" <|
                \_ ->
                    let
                        asking : Model
                        asking =
                            begun FactoryPending |> Tuple.first
                    in
                    ( Step.drainOver 1 asking |> Tuple.first |> consoleOf, Step.drainOver 2 asking |> Tuple.first |> cardOf )
                        |> Expect.equal ( Listing 2 [], ReadFailed ListNoAnswer )
            , test "the link gone mid-listing: unread, the console free" <|
                \_ ->
                    begun FactoryPending
                        |> Tuple.first
                        |> Step.step LinkLost
                        |> Tuple.first
                        |> (\model -> ( cardOf model, consoleOf model ))
                        |> Expect.equal ( NotRead, Idle )
            ]
        , describe "deleting"
            [ test "DELETE asks on the row; KEEP takes it back" <|
                \_ ->
                    let
                        asked : Model
                        asked =
                            onCard (AskDelete mine.stem) (listed (FactoryKnown factoryNames)) |> Tuple.first
                    in
                    ( cardOf asked, onCard KeepIt asked |> Tuple.first |> cardOf )
                        |> Expect.equal ( Read [ sine, mine ] (Confirm mine.stem), Read [ sine, mine ] Calm )
            , test "a factory source, or any while the factory list isn't known: never asked" <|
                \_ ->
                    [ onCard (AskDelete sine.stem) (listed (FactoryKnown factoryNames))
                    , onCard (AskDelete mine.stem) (listed (FactoryMissing "404"))
                    , onCard (AskDelete mine.stem) (listed FactoryPending)
                    ]
                        |> List.map (Tuple.first >> cardOf)
                        |> Expect.equal (List.repeat 3 (Read [ sine, mine ] Calm))
            , test "confirmed: rm, awaited; its OK lists the card again, the deletion said over the new list" <|
                \_ ->
                    let
                        ( out, asked ) =
                            deleting (listed (FactoryKnown factoryNames))

                        ( gone, afterOk ) =
                            lines [ "OK" ] out

                        ( relisted, _ ) =
                            lines [ "E90B6618.SRC 24123", "OK" ] gone
                    in
                    ( ( consoleOf out, asked ), afterOk, cardOf relisted )
                        |> Expect.equal
                            ( ( Removing 3 mine, [ ToJs (SendLine "rm /CHIMERA/TAPES/8266E80B.SRC"), AwaitCard 3 ] )
                            , [ [ ToJs (SendLine "ls tapes"), AwaitCard 4 ] ]
                            , Read [ sine ] (Deleted mine.stem)
                            )
            , test "refused or busy: kept, and why; out of turn: unknown till the unit has answered everything" <|
                \_ ->
                    let
                        out : Model
                        out =
                            deleting (listed (FactoryKnown factoryNames)) |> Tuple.first
                    in
                    [ "ERR rm: the open project uses it", "ERR busy", "ERR rm takes /CHIMERA/SOUNDS/S#######", "READY" ]
                        |> List.map (\line -> lines [ line ] out |> Tuple.first |> (\model -> ( cardOf model, consoleOf model )))
                        |> Expect.equal
                            [ ( Read [ sine, mine ] (Kept mine.stem InUse), Idle )
                            , ( Read [ sine, mine ] (Kept mine.stem RmBusy), Idle )
                            , ( Read [ sine, mine ] (Kept mine.stem RmUsage), Idle )
                            , ( Read [ sine, mine ] (Unknown mine.stem), Resyncing )
                            ]
            , test "the refusal is said on the page in the unit's words" <|
                \_ ->
                    deleting (listed (FactoryKnown factoryNames))
                        |> Tuple.first
                        |> lines [ "ERR rm: the open project uses it" ]
                        |> Tuple.first
                        |> viewOf
                        |> Query.has [ Sel.text "The unit kept 8266E80B: the open project uses it." ]
            ]
        , describe "an empty or cut factory list"
            [ test "offers no DELETE: empty, blank, cut before its end line, or short of its count" <|
                \_ ->
                    [ "", "\n\n", "E90B6618 SINE C4\n", "E90B6618 SINE C4\nEND 2\n", "END 0\n", "E90B6618 SINE C4\nEND 1\n5D268CF5 EPIANO\n" ]
                        |> List.map (Card.parseFactory >> Result.toMaybe)
                        |> Expect.equal (List.repeat 6 Nothing)
            ]
        , describe "no answer to a delete"
            [ test "a source made meanwhile doesn't move its wait: it still ends" <|
                \_ ->
                    withSource <|
                        \source ->
                            let
                                ( out, asked ) =
                                    deleting (listed (FactoryKnown factoryNames) |> holding source)

                                ( ended, _ ) =
                                    Step.hand Make out |> Tuple.first |> expire asked
                            in
                            ended |> CardStep.asking |> Expect.equal False
            , test "the page doesn't say the unit kept it: it may be gone" <|
                \_ ->
                    Tuple.first unanswered
                        |> Expect.all [ saysNone "The unit kept", saysAll [ "8266E80B may already be gone from the card" ] ]
            , test "a late OK isn't the next row's: nothing goes till the unit has answered everything, then the card is listed" <|
                \_ ->
                    let
                        ( waiting, asked ) =
                            unanswered

                        ( late, afterLate ) =
                            lines [ "OK" ] waiting

                        ( quiet, afterBarrier ) =
                            lines [ barrier ] late
                    in
                    Expect.all
                        [ \_ -> asked |> Expect.equal [ ToJs (SendLine "abort") ]
                        , \_ -> afterLate |> Expect.equal [ [] ]
                        , \_ -> deleting late |> Tuple.second |> Expect.equal []
                        , \_ -> afterBarrier |> List.concatMap (List.filter ((==) (ToJs (SendLine "ls tapes")))) |> List.length |> Expect.equal 1
                        , \_ -> lines [ "E90B6618.SRC 24123", "OK" ] quiet |> Tuple.first |> saysAll [ "Deleted 8266E80B from the card." ]
                        , \_ -> lines [ "E90B6618.SRC 24123", "8266E80B.SRC 600000", "OK" ] quiet |> Tuple.first |> saysAll [ "The unit kept 8266E80B: it didn't answer in time." ]
                        ]
                        ()
            , test "not found: already gone, and the card listed again" <|
                \_ ->
                    let
                        ( gone, asked ) =
                            deleting (listed (FactoryKnown factoryNames)) |> Tuple.first |> lines [ "ERR rm: not found" ]
                    in
                    Expect.all
                        [ \_ -> List.concat asked |> List.member (ToJs (SendLine "ls tapes")) |> Expect.equal True
                        , \_ -> saysNone "The unit kept" gone
                        , \_ -> saysAll [ "8266E80B was already gone from the card." ] gone
                        ]
                        ()
            , test "a listing's late lines aren't the next listing's" <|
                \_ ->
                    let
                        ( out, asked ) =
                            begun (FactoryKnown factoryNames)

                        ( waiting, after ) =
                            expire asked out
                    in
                    ( after, lines [ "8266E80B.SRC 600000", "OK" ] waiting |> Tuple.second )
                        |> Expect.equal ( [ ToJs (SendLine "abort") ], [ [], [] ] )
            ]
        , test "the confirm says what else loses the source" <|
            \_ ->
                onCard (AskDelete mine.stem) (listed (FactoryKnown factoryNames))
                    |> Tuple.first
                    |> saysAll [ "Other projects and Sounds that use it will load with SOURCE MISSING." ]
        , describe "one thing on the wire"
            [ test "while a listing awaits, SEND and CLOSE do nothing" <|
                \_ ->
                    withSource <|
                        \source ->
                            let
                                listing : Model
                                listing =
                                    holding source (open (FactoryKnown factoryNames)) |> withConsole (Listing 1 [])
                            in
                            [ Step.hand SendIt listing, Step.hand Close listing ]
                                |> Expect.equal [ ( listing, [] ), ( listing, [] ) ]
            , test "while a put is out, no listing or delete starts, and an ls line is the put's" <|
                \_ ->
                    withSource <|
                        \source ->
                            let
                                ( putting, _ ) =
                                    Step.hand SendIt (holding source (listed (FactoryKnown factoryNames)))

                                ( asked, _ ) =
                                    onCard (AskDelete mine.stem) putting
                            in
                            ( onCard ConfirmDelete asked |> Tuple.second
                            , CardStep.list putting |> Tuple.second
                            , Step.step (Line (Reply.parse "8266E80B.SRC 600000")) putting |> Tuple.first |> consoleOf
                            )
                                |> Expect.equal ( [], [], Draining 3 )
            , test "while an aborted put drains, the delete waits; once it is over, it goes" <|
                \_ ->
                    let
                        draining : Model
                        draining =
                            listed (FactoryKnown factoryNames) |> withConsole (Draining 1)
                    in
                    ( deleting draining |> Tuple.second
                    , deleting (Step.drainOver 1 draining |> Tuple.first) |> Tuple.second
                    )
                        |> Expect.equal ( [], [ ToJs (SendLine "rm /CHIMERA/TAPES/8266E80B.SRC"), AwaitCard 3 ] )
            , test "a source sent from this panel is listed by its name, with DELETE" <|
                \_ ->
                    withSource <|
                        \source ->
                            Step.hand SendIt (holding source (listed (FactoryKnown factoryNames)))
                                |> Tuple.first
                                |> lines [ "READY", "ACK 262144", "ACK 524288", "ACK 600000", "OK", "E90B6618.SRC 24123", "8266E80B.SRC 600000", "OK" ]
                                |> Tuple.first
                                |> viewOf
                                |> Query.find [ Sel.attribute (Attr.attribute "data-stem" "8266E80B") ]
                                |> Expect.all
                                    [ Query.has [ Sel.text "SINE" ]
                                    , Query.has [ Sel.tag "button", Sel.containing [ Sel.text "DELETE" ] ]
                                    ]
            , test "a factory source: FACTORY, its name, no DELETE" <|
                \_ ->
                    listed (FactoryKnown factoryNames)
                        |> viewOf
                        |> Query.find [ Sel.attribute (Attr.attribute "data-stem" "E90B6618") ]
                        |> Expect.all
                            [ Query.has [ Sel.text "SINE C4" ]
                            , Query.has [ Sel.text "FACTORY" ]
                            , Query.hasNot [ Sel.tag "button" ]
                            ]
            , test "no factory list: no DELETE anywhere, and why" <|
                \_ ->
                    listed (FactoryMissing "factory-tapes.txt: 404")
                        |> viewOf
                        |> Expect.all
                            [ Query.find [ Sel.id "tape-card" ] >> Query.hasNot [ Sel.tag "button" ]
                            , Query.has [ Sel.containing [ Sel.text "so it offers none for deletion" ] ]
                            ]
            , test "unlinked: no list, a unit asked for" <|
                \_ ->
                    Step.step (Begun False) (open (FactoryKnown factoryNames))
                        |> Tuple.first
                        |> viewOf
                        |> Query.has [ Sel.containing [ Sel.text "Connect a unit to see the TAPE sources on its card" ] ]
            ]
        ]


{-| The waits asked for, all run out, one after another.
-}
expire : List Request -> Model -> ( Model, List Request )
expire asked start =
    List.foldl
        (\request ( model, reqs ) ->
            case request of
                Await number ->
                    Step.timedOut number model |> Tuple.mapSecond (\more -> reqs ++ more)

                AwaitCard number ->
                    Step.drainOver number model |> Tuple.mapSecond (\more -> reqs ++ more)

                AwaitQuiet number ->
                    Step.drainOver number model |> Tuple.mapSecond (\more -> reqs ++ more)

                AwaitSettle number ->
                    Step.drainOver number model |> Tuple.mapSecond (\more -> reqs ++ more)

                ToJs _ ->
                    ( model, reqs )
        )
        ( start, [] )
        asked


{-| A delete of `mine` out, its wait run out.
-}
unanswered : ( Model, List Request )
unanswered =
    let
        ( out, asked ) =
            deleting (listed (FactoryKnown factoryNames))
    in
    expire asked out


barrier : String
barrier =
    "ERR unknown command abort, try help"


saysAll : List String -> Model -> Expect.Expectation
saysAll wanted model =
    viewOf model |> Query.has [ Sel.all (List.map (\words -> Sel.containing [ Sel.text words ]) wanted) ]


saysNone : String -> Model -> Expect.Expectation
saysNone words model =
    viewOf model |> Query.hasNot [ Sel.text words ]


{-| `tape.wasm`'s report for the imported source `mine`: three chunks.
-}
withSource : (Report.Source -> Expect.Expectation) -> Expect.Expectation
withSource check =
    case Report.parseSource (String.join "\n" [ "stem 8266E80B", "bytes 600000", "crc 0BADF00D", "name SINE", "shape plain", "rate 24000", "frames 400000", "count 1", "root 5700", "period 7149254", "cost 600032", "free 158000", "fit streams", "limit 1048576", "why -", "" ]) of
        Ok parsed ->
            check parsed

        Err why ->
            Expect.fail why


take : Report.Take
take =
    { file = "sine.wav", rate = 48000, frames = 24000, name = "SINE" }


holding : Report.Source -> Model -> Model
holding source (Model fields) =
    Model { fields | stage = Holding { take = take, settings = Settings.defaults take, work = Made source Silent } }


withConsole : Console -> Model -> Model
withConsole console (Model fields) =
    Model { fields | console = console }
