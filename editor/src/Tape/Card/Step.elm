-- SPDX-License-Identifier: GPL-3.0-or-later


module Tape.Card.Step exposing (asking, garbled, hand, list, putOut, reply, resynced, unanswered, wire)

{-| The card's sources, listed and deleted over the console the `put` uses,
pure: `ls tapes` gathers its lines into the list until its `OK`; `rm`'s
`OK` lists the card again, its `ERR rm: <why>` is kept on the list for the
page to say. Each awaits its answer within `replyWaitMs` by its own number
(`AwaitCard` → `unanswered`). Only one thing is on the wire at a time
(`wire`): a listing or a delete starts only on an `Idle` console with no
`put` out, and SEND needs an `Idle` console (`Tape.Step`).

A request with no answer, or one out of turn, may still be answered: the
console is `Resyncing` until the unit has said everything it owed.

`reply` and `garbled` are `Nothing` when no card request is out: the line
is the `put`'s, and `Tape.Step` takes it.

-}

import Tape.Card exposing (Card(..), CardHand(..), Entry, KeepReason(..), Kind(..), ListFailure(..), Listed(..), LsError(..), Note(..), RmError(..), Wire(..), kindOf, rmPath)
import Tape.Reply as Reply exposing (Reply(..))
import Tape.Report exposing (Stem)
import Tape.Types exposing (Console(..), Js(..), Link(..), Model(..), Request(..), Stage(..), Work(..))


{-| A new wait's number, shared with the drains: no other use of the page
moves it.
-}
waiting : Model -> ( Model, Int )
waiting (Model fields) =
    ( Model { fields | drains = fields.drains + 1 }, fields.drains + 1 )


{-| Whether a `put` is out (its work `Sending`).
-}
putOut : Stage -> Bool
putOut stage =
    case stage of
        Holding held ->
            case held.work of
                Sending _ _ ->
                    True

                Unmade ->
                    False

                Making _ ->
                    False

                Made _ _ ->
                    False

                Unmakeable _ ->
                    False

                Sent _ _ ->
                    False

        Opening ->
            False

        Empty _ ->
            False

        Reading _ ->
            False

        Closing ->
            False


wire : Model -> Wire
wire (Model fields) =
    case ( fields.link, fields.console, putOut fields.stage ) of
        ( Linked, Idle, False ) ->
            Free

        _ ->
            Taken


{-| Whether a listing or a delete awaits its answer.
-}
asking : Model -> Bool
asking (Model fields) =
    case fields.console of
        Listing _ _ ->
            True

        Removing _ _ ->
            True

        Idle ->
            False

        Draining _ ->
            False

        Settling _ ->
            False

        Resyncing ->
            False


{-| `ls tapes` asked, on a free wire; else nothing.
-}
list : Model -> ( Model, List Request )
list model =
    case wire model of
        Free ->
            let
                ( Model fields, number ) =
                    waiting model
            in
            ( Model { fields | console = Listing number [] }, [ ToJs (SendLine "ls tapes"), AwaitCard number ] )

        Taken ->
            ( model, [] )


withCard : Card -> Model -> Model
withCard card (Model fields) =
    Model { fields | card = card }


idle : Model -> Model
idle (Model fields) =
    Model { fields | console = Idle }


{-| A hand on the list. DELETE only on a source listed and known to be
imported; the delete itself only on a free wire.
-}
hand : CardHand -> Model -> ( Model, List Request )
hand cardHand ((Model fields) as model) =
    case ( cardHand, fields.card ) of
        ( AskDelete stem, Read entries _ ) ->
            case ( find stem entries, kindOf fields.factory stem ) of
                ( Just _, Imported ) ->
                    ( withCard (Read entries (Confirm stem)) model, [] )

                _ ->
                    ( model, [] )

        ( KeepIt, Read entries (Confirm _) ) ->
            ( withCard (Read entries Calm) model, [] )

        ( ConfirmDelete, Read entries (Confirm stem) ) ->
            case ( find stem entries, wire model ) of
                ( Just entry, Free ) ->
                    let
                        ( Model asked, number ) =
                            waiting (withCard (Read entries Calm) model)
                    in
                    ( Model { asked | console = Removing number entry }, [ ToJs (SendLine (rmPath stem)), AwaitCard number ] )

                _ ->
                    ( model, [] )

        _ ->
            ( model, [] )


find : Stem -> List Entry -> Maybe Entry
find stem =
    List.filter (\entry -> entry.stem == stem) >> List.head


{-| The sources the list shows.
-}
shownOf : Card -> List Entry
shownOf card =
    case card of
        Read shown _ ->
            shown

        NotRead ->
            []

        ReadFailed _ ->
            []


{-| A line while a card request is out.
-}
reply : Reply -> Model -> Maybe ( Model, List Request )
reply line ((Model fields) as model) =
    case fields.console of
        Listing number sofar ->
            Just (listed line number sofar model)

        Removing _ entry ->
            Just (removed line entry model)

        Idle ->
            Nothing

        Draining _ ->
            Nothing

        Settling _ ->
            Nothing

        Resyncing ->
            Nothing


listed : Reply -> Int -> List Entry -> Model -> ( Model, List Request )
listed line number sofar ((Model fields) as model) =
    let
        gathering : List Entry -> ( Model, List Request )
        gathering entries =
            ( Model { fields | console = Listing number entries }, [] )

        failed : ListFailure -> ( Model, List Request )
        failed failure =
            ( idle (withCard (ReadFailed failure) model), [] )

        outOfTurn : ( Model, List Request )
        outOfTurn =
            resync (withCard (ReadFailed (ListOutOfTurn (Reply.word line))) model)

        read : List Entry -> ( Model, List Request )
        read entries =
            ( idle (withCard (Read entries (settled entries fields.card)) model), [] )
    in
    case line of
        LsLine (SourceFile entry) ->
            gathering (entry :: sofar)

        LsLine OtherFile ->
            gathering sofar

        Done ->
            read (List.reverse sofar)

        LsRefused NoFolder ->
            read []

        LsRefused (LsOther why) ->
            failed (ListRefused why)

        Busy ->
            failed ListBusy

        Ready ->
            outOfTurn

        Present ->
            outOfTurn

        Ack _ ->
            outOfTurn

        Refused _ ->
            outOfTurn

        RmRefused _ ->
            outOfTurn

        Unexpected _ ->
            outOfTurn


{-| What the last delete came to stays said over the list that follows it;
one with no answer is settled by that list.
-}
settled : List Entry -> Card -> Note
settled entries card =
    case card of
        Read _ (Unknown stem) ->
            case find stem entries of
                Just _ ->
                    Kept stem RmNoAnswer

                Nothing ->
                    Deleted stem

        Read _ (Confirm _) ->
            Calm

        Read _ ((Deleted _) as note) ->
            note

        Read _ ((AlreadyGone _) as note) ->
            note

        Read _ ((Kept _ _) as note) ->
            note

        Read _ Calm ->
            Calm

        NotRead ->
            Calm

        ReadFailed _ ->
            Calm


{-| An old answer may still be on its way: `abort`, and every line dropped
until the unit refuses it (`resynced`).
-}
resync : Model -> ( Model, List Request )
resync (Model fields) =
    ( Model { fields | console = Resyncing }, [ ToJs (SendLine "abort") ] )


{-| The unit has said everything it owed. A list that was read is read
again; one that failed stays said.
-}
resynced : Model -> ( Model, List Request )
resynced ((Model fields) as model) =
    case fields.card of
        Read _ _ ->
            list (idle model)

        NotRead ->
            ( idle model, [] )

        ReadFailed _ ->
            ( idle model, [] )


removed : Reply -> Entry -> Model -> ( Model, List Request )
removed line entry ((Model fields) as model) =
    let
        entries : List Entry
        entries =
            shownOf fields.card

        relist : Note -> ( Model, List Request )
        relist note =
            list (idle (withCard (Read entries note) model))

        kept : KeepReason -> ( Model, List Request )
        kept reason =
            ( idle (withCard (Read entries (Kept entry.stem reason)) model), [] )

        outOfTurn : ( Model, List Request )
        outOfTurn =
            resync (withCard (Read entries (Unknown entry.stem)) model)
    in
    case line of
        Done ->
            relist (Deleted entry.stem)

        RmRefused NotFound ->
            relist (AlreadyGone entry.stem)

        RmRefused (Refusal reason) ->
            kept reason

        Busy ->
            kept RmBusy

        Ready ->
            outOfTurn

        Present ->
            outOfTurn

        Ack _ ->
            outOfTurn

        Refused _ ->
            outOfTurn

        LsLine _ ->
            outOfTurn

        LsRefused _ ->
            outOfTurn

        Unexpected _ ->
            outOfTurn


{-| What `tape.js` couldn't read, while a card request is out: it ends
that request, said as out of turn.
-}
garbled : String -> Model -> Maybe ( Model, List Request )
garbled what model =
    reply (Unexpected what) model


{-| Wait `number` run out: if the request it was for is still out, it ends
with no answer, and the console resyncs.
-}
unanswered : Int -> Model -> ( Model, List Request )
unanswered number ((Model fields) as model) =
    case fields.console of
        Listing current _ ->
            if current == number then
                resync (withCard (ReadFailed ListNoAnswer) model)

            else
                ( model, [] )

        Removing current entry ->
            if current == number then
                resync (withCard (Read (shownOf fields.card) (Unknown entry.stem)) model)

            else
                ( model, [] )

        Idle ->
            ( model, [] )

        Draining _ ->
            ( model, [] )

        Settling _ ->
            ( model, [] )

        Resyncing ->
            ( model, [] )
