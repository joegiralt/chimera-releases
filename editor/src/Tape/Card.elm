-- SPDX-License-Identifier: GPL-3.0-or-later


module Tape.Card exposing
    ( Card(..)
    , CardHand(..)
    , Entry
    , Factory(..)
    , Kind(..)
    , ListFailure(..)
    , Listed(..)
    , LsError(..)
    , Note(..)
    , RmError(..)
    , RmFailure(..)
    , Wire(..)
    , entryLine
    , kindOf
    , lsError
    , parseFactory
    , rmError
    , rmPath
    , sayRmError
    )

{-| The TAPE sources on the unit's card, as `ls tapes` lists them, and their
deletion (`rm /CHIMERA/TAPES/<CRC>.SRC`). The firmware doesn't know which
are factory: the editor reads that from the kit's `factory-tapes.txt`, and
offers DELETE only on a source it knows is not one.
-}

import Dict exposing (Dict)
import Tape.Report as Report exposing (Stem)


{-| A source on the card: its file's stem (its CRC) and size.
-}
type alias Entry =
    { stem : Stem
    , bytes : Int
    }


{-| What the panel knows of the card: nothing read yet (no link, or not
asked), its sources and what a hand last did to them, or why it couldn't
be read.
-}
type Card
    = NotRead
    | Read (List Entry) Note
    | ReadFailed ListFailure


{-| A hand on the list: DELETE asked on a source and awaiting DELETE or
KEEP, or what the last delete came to.
-}
type Note
    = Calm
    | Confirm Stem
    | Deleted Stem
    | Kept Stem RmFailure


type ListFailure
    = ListBusy
    | ListNoAnswer
    | ListOutOfTurn String
    | ListRefused String


type RmFailure
    = RmBusy
    | RmNoAnswer
    | RmOutOfTurn String
    | RmSaid RmError


{-| `ERR rm: <why>`, and the console's own refusals of the line.
-}
type RmError
    = InUse
    | NotFound
    | RmNotInBuild
    | RmUsage
    | RmOther String


{-| The kit's factory set, by stem: its names; not loaded yet; or why it
couldn't be (then no source is offered for deletion).
-}
type Factory
    = FactoryPending
    | FactoryKnown (Dict String String)
    | FactoryMissing String


{-| A source as the list shows it: one of the factory set (by its name), an
imported one (DELETE offered), or unknown while the factory list isn't.
-}
type Kind
    = FactorySource String
    | Imported
    | Unsure


{-| Whether the console is free for a listing or a delete: linked, no
`put` out or draining, no other card request awaiting its answer.
-}
type Wire
    = Free
    | Taken


type CardHand
    = AskDelete Stem
    | ConfirmDelete
    | KeepIt


kindOf : Factory -> Stem -> Kind
kindOf factory stem =
    case factory of
        FactoryKnown names ->
            case Dict.get (Report.stemText stem) names of
                Just name ->
                    FactorySource name

                Nothing ->
                    Imported

        FactoryPending ->
            Unsure

        FactoryMissing _ ->
            Unsure


{-| `factory-tapes.txt`: a line `<8 hex CRC> <NAME>` per source, blank lines
let by; any other line and the whole list is refused.
-}
parseFactory : String -> Result String (Dict String String)
parseFactory text =
    String.lines text
        |> List.indexedMap Tuple.pair
        |> List.foldl
            (\( idx, raw ) sofar ->
                Result.andThen
                    (\names ->
                        let
                            line : String
                            line =
                                String.trim raw
                        in
                        if line == "" then
                            Ok names

                        else
                            case ( Report.stemFrom (String.left 8 line), String.trim (String.dropLeft 8 line) ) of
                                ( Just stem, name ) ->
                                    if name /= "" && String.slice 8 9 line == " " then
                                        Ok (Dict.insert (Report.stemText stem) name names)

                                    else
                                        Err ("line " ++ String.fromInt (idx + 1) ++ " has no name")

                                ( Nothing, _ ) ->
                                    Err ("line " ++ String.fromInt (idx + 1) ++ " isn't `<CRC> <NAME>`")
                    )
                    sofar
            )
            (Ok Dict.empty)


{-| An `ls tapes` line: a source's file, or another file in the folder
(the list skips it).
-}
type Listed
    = SourceFile Entry
    | OtherFile


{-| `ERR ls: <why>`: no `/CHIMERA/TAPES` folder (a card no source was ever
copied to: none), or another store error's words.
-}
type LsError
    = NoFolder
    | LsOther String


lsError : String -> LsError
lsError why =
    case why of
        "FILE NOT FOUND" ->
            NoFolder

        _ ->
            LsOther why


{-| An `ls tapes` line, `<NAME> <bytes>`; anything else, Nothing.
-}
entryLine : String -> Maybe Listed
entryLine line =
    case String.words line of
        [ name, size ] ->
            if size /= "" && String.length size <= 10 && String.all Char.isDigit size && String.contains "." name then
                String.toInt size
                    |> Maybe.map
                        (\bytes ->
                            case ( String.endsWith ".SRC" name && String.length name == 12, Report.stemFrom (String.left 8 name) ) of
                                ( True, Just stem ) ->
                                    SourceFile { stem = stem, bytes = bytes }

                                ( True, Nothing ) ->
                                    OtherFile

                                ( False, _ ) ->
                                    OtherFile
                        )

            else
                Nothing

        [] ->
            Nothing

        [ _ ] ->
            Nothing

        _ :: _ :: _ :: _ ->
            Nothing


{-| `ERR rm: <why>`'s words.
-}
rmError : String -> RmError
rmError why =
    case why of
        "the open project uses it" ->
            InUse

        "not found" ->
            NotFound

        _ ->
            RmOther why


{-| `rm`'s argument for a source.
-}
rmPath : Stem -> String
rmPath stem =
    "rm " ++ Report.remotePath stem


{-| What the user is told of a refusal.
-}
sayRmError : RmError -> String
sayRmError error =
    case error of
        InUse ->
            "the open project uses it"

        NotFound ->
            "it isn't on the card any more"

        RmNotInBuild ->
            "this firmware can't delete files over USB"

        RmUsage ->
            "this firmware doesn't delete TAPE sources over USB; update it"

        RmOther why ->
            why
