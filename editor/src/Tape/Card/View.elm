-- SPDX-License-Identifier: GPL-3.0-or-later


module Tape.Card.View exposing (view)

{-| The card's TAPE sources under the import: each by its factory name, the
name this panel sent it under, or its CRC, with its size. An imported one
has DELETE, which asks on its own row (DELETE / KEEP) before `rm` goes; a
factory one is marked FACTORY and kept. While the factory list isn't
known, none is offered for deletion, and the page says why.
-}

import Dict exposing (Dict)
import Html exposing (Html, button, div, p, span, text)
import Html.Attributes exposing (attribute, class, disabled)
import Html.Events exposing (onClick)
import Tape.Card exposing (Card(..), CardHand(..), Entry, Factory(..), Kind(..), ListFailure(..), Note(..), Wire(..), kindOf, sayKeepReason)
import Tape.Card.Step as CardStep
import Tape.Report as Report exposing (Stem)
import Tape.Types exposing (Console(..), Hand(..), Link(..), Model(..))
import Ui.Control as Control


view : (Int -> String) -> Model -> List (Html Hand)
view kib ((Model fields) as model) =
    case ( fields.link, fields.card ) of
        ( Unlinked, _ ) ->
            [ say "Connect a unit to see the TAPE sources on its card, and delete the ones you imported." ]

        ( Linked, NotRead ) ->
            [ say "Reading the card…" ]

        ( Linked, ReadFailed failure ) ->
            [ p [ class "tissue" ] [ text ("Couldn't read the card's sources: " ++ listFailureText failure ++ ".") ] ]

        ( Linked, Read entries note ) ->
            let
                named : Entry -> ( Entry, Kind, String )
                named entry =
                    let
                        kind : Kind
                        kind =
                            kindOf fields.factory entry.stem
                    in
                    ( entry, kind, nameOf fields.sent kind entry.stem )

                rows : List (Html Hand)
                rows =
                    if List.isEmpty entries then
                        [ say "No TAPE sources on the card." ]

                    else
                        List.map (named >> row kib fields.console (CardStep.wire model) note) entries
            in
            factoryLine fields.factory
                ++ reading fields.console
                ++ div [ class "tcard", Control.ariaLabel "THE CARD'S TAPE SOURCES" ] rows
                :: noteLine (List.map named entries) note


{-| A factory source by its name; an imported one by the name it was sent
under in this panel, else its CRC.
-}
nameOf : Dict String String -> Kind -> Stem -> String
nameOf sent kind stem =
    case kind of
        FactorySource name ->
            name

        Imported ->
            Dict.get (Report.stemText stem) sent |> Maybe.withDefault (Report.stemText stem)

        Unsure ->
            Dict.get (Report.stemText stem) sent |> Maybe.withDefault (Report.stemText stem)


factoryLine : Factory -> List (Html msg)
factoryLine factory =
    case factory of
        FactoryKnown _ ->
            []

        FactoryPending ->
            [ say "Reading the factory set's list…" ]

        FactoryMissing why ->
            [ p [ class "tissue" ] [ text ("The editor couldn't read which sources are the factory set's (" ++ why ++ "), so it offers none for deletion.") ] ]


reading : Console -> List (Html msg)
reading console =
    case console of
        Listing _ _ ->
            [ say "Reading the card…" ]

        Removing _ _ ->
            []

        Idle ->
            []

        Draining _ ->
            []

        Settling _ ->
            [ say "Reading the card…" ]

        Resyncing ->
            [ say "Waiting for the unit to answer. If it doesn't, CLOSE and connect it again." ]


row : (Int -> String) -> Console -> Wire -> Note -> ( Entry, Kind, String ) -> Html Hand
row kib console wire note ( entry, kind, name ) =
    let
        removing : Bool
        removing =
            case console of
                Removing _ out ->
                    out.stem == entry.stem

                Idle ->
                    False

                Draining _ ->
                    False

                Settling _ ->
                    False

                Resyncing ->
                    False

                Listing _ _ ->
                    False

        confirming : Bool
        confirming =
            note == Confirm entry.stem

        size : String
        size =
            kib entry.bytes

        hands : List (Html Hand)
        hands =
            case ( kind, removing, confirming ) of
                ( Imported, True, _ ) ->
                    [ span [ class "k" ] [ text "DELETING…" ] ]

                ( Imported, False, True ) ->
                    [ span [] [ text ("Delete " ++ name ++ " from the card? Other projects and Sounds that use it will load with SOURCE MISSING.") ]
                    , div [ class "words" ]
                        [ button [ onClick (OnCard ConfirmDelete), disabled (wire == Taken) ] [ text "DELETE" ]
                        , button [ onClick (OnCard KeepIt) ] [ text "KEEP" ]
                        ]
                    ]

                ( Imported, False, False ) ->
                    [ div [ class "words" ] [ button [ onClick (OnCard (AskDelete entry.stem)), disabled (wire == Taken) ] [ text "DELETE" ] ] ]

                ( FactorySource _, _, _ ) ->
                    [ span [ class "k" ] [ text "FACTORY" ] ]

                ( Unsure, _, _ ) ->
                    []
    in
    div [ class "uline", attribute "data-stem" (Report.stemText entry.stem) ]
        (span [ class "v" ] [ text name ] :: span [ class "tsize" ] [ text size ] :: hands)


noteLine : List ( Entry, Kind, String ) -> Note -> List (Html msg)
noteLine named note =
    let
        called : Stem -> String
        called stem =
            List.filter (\( entry, _, _ ) -> entry.stem == stem) named
                |> List.head
                |> Maybe.map (\( _, _, name ) -> name)
                |> Maybe.withDefault (Report.stemText stem)
    in
    case note of
        Calm ->
            []

        Confirm _ ->
            []

        Deleted stem ->
            [ say ("Deleted " ++ called stem ++ " from the card.") ]

        AlreadyGone stem ->
            [ say (called stem ++ " was already gone from the card.") ]

        Unknown stem ->
            [ p [ class "tissue" ] [ text ("The unit didn't answer as expected, so " ++ called stem ++ " may already be gone from the card.") ] ]

        Kept stem reason ->
            [ p [ class "tissue" ] [ text ("The unit kept " ++ called stem ++ ": " ++ sayKeepReason reason ++ ".") ] ]


say : String -> Html msg
say line =
    p [] [ text line ]


listFailureText : ListFailure -> String
listFailureText failure =
    case failure of
        ListBusy ->
            "the unit was busy with its card; reopen the panel in a moment"

        ListNoAnswer ->
            "the unit didn't answer in time"

        ListOutOfTurn line ->
            "the unit said something out of turn (" ++ line ++ ")"

        ListRefused why ->
            why
