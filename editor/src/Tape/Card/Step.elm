-- SPDX-License-Identifier: GPL-3.0-or-later


module Tape.Card.Step exposing (asking, garbled, hand, list, putOut, reply, ticked, timedOut, wire)

{-| The card's sources, listed and deleted over the console the `put` uses,
pure: `ls tapes` gathers its lines into the list until its `OK`; `rm`'s
`OK` lists the card again, its `ERR rm: <why>` is kept on the list for the
page to say. Each awaits its answer within `replyWaitMs` (`Await` →
`TimedOut`). Only one thing is on the wire at a time (`wire`): a listing
or a delete starts only on an `Idle` console with no `put` out, and SEND
needs an `Idle` console (`Tape.Step`).

`reply`, `garbled` and `timedOut` are `Nothing` when no card request is
out: the line or the wait is the `put`'s, and `Tape.Step` takes it.

-}

import Tape.Card exposing (Card(..), CardHand(..), Entry, Kind(..), ListFailure(..), Listed(..), LsError(..), Note(..), RmFailure(..), Wire(..), kindOf, rmPath)
import Tape.Reply as Reply exposing (Reply(..))
import Tape.Report exposing (Stem)
import Tape.Types exposing (Console(..), Js(..), Link(..), Model(..), Request(..), Stage(..), Work(..))


{-| The tick moved on: only the newest wait can time out.
-}
ticked : Model -> ( Model, Int )
ticked (Model fields) =
    ( Model { fields | tick = fields.tick + 1 }, fields.tick + 1 )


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
        Listing _ ->
            True

        Removing _ ->
            True

        Idle ->
            False

        Draining _ ->
            False

        Settling _ ->
            False


{-| `ls tapes` asked, on a free wire; else nothing.
-}
list : Model -> ( Model, List Request )
list model =
    case wire model of
        Free ->
            let
                ( Model fields, tick ) =
                    ticked model
            in
            ( Model { fields | console = Listing [] }, [ ToJs (SendLine "ls tapes"), Await tick ] )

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
                        ( Model asked, tick ) =
                            ticked (withCard (Read entries Calm) model)
                    in
                    ( Model { asked | console = Removing entry }, [ ToJs (SendLine (rmPath stem)), Await tick ] )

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
        Listing sofar ->
            Just (listed line sofar model)

        Removing entry ->
            Just (removed line entry model)

        Idle ->
            Nothing

        Draining _ ->
            Nothing

        Settling _ ->
            Nothing


listed : Reply -> List Entry -> Model -> ( Model, List Request )
listed line sofar ((Model fields) as model) =
    let
        gathering : List Entry -> ( Model, List Request )
        gathering entries =
            ( Model { fields | console = Listing entries }, [] )

        failed : ListFailure -> ( Model, List Request )
        failed failure =
            ( idle (withCard (ReadFailed failure) model), [] )

        read : List Entry -> ( Model, List Request )
        read entries =
            ( idle (withCard (Read entries (keptNote fields.card)) model), [] )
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
            failed (ListOutOfTurn (Reply.word line))

        Present ->
            failed (ListOutOfTurn (Reply.word line))

        Ack _ ->
            failed (ListOutOfTurn (Reply.word line))

        Refused _ ->
            failed (ListOutOfTurn (Reply.word line))

        RmRefused _ ->
            failed (ListOutOfTurn (Reply.word line))

        Unexpected _ ->
            failed (ListOutOfTurn (Reply.word line))


{-| What the last delete came to stays said over the list that follows it.
-}
keptNote : Card -> Note
keptNote card =
    case card of
        Read _ (Deleted stem) ->
            Deleted stem

        Read _ (Kept stem failure) ->
            Kept stem failure

        Read _ Calm ->
            Calm

        Read _ (Confirm _) ->
            Calm

        NotRead ->
            Calm

        ReadFailed _ ->
            Calm


removed : Reply -> Entry -> Model -> ( Model, List Request )
removed line entry ((Model fields) as model) =
    let
        entries : List Entry
        entries =
            shownOf fields.card

        kept : RmFailure -> ( Model, List Request )
        kept failure =
            ( idle (withCard (Read entries (Kept entry.stem failure)) model), [] )
    in
    case line of
        Done ->
            list (idle (withCard (Read entries (Deleted entry.stem)) model))

        RmRefused error ->
            kept (RmSaid error)

        Busy ->
            kept RmBusy

        Ready ->
            kept (RmOutOfTurn (Reply.word line))

        Present ->
            kept (RmOutOfTurn (Reply.word line))

        Ack _ ->
            kept (RmOutOfTurn (Reply.word line))

        Refused _ ->
            kept (RmOutOfTurn (Reply.word line))

        LsLine _ ->
            kept (RmOutOfTurn (Reply.word line))

        LsRefused _ ->
            kept (RmOutOfTurn (Reply.word line))

        Unexpected _ ->
            kept (RmOutOfTurn (Reply.word line))


{-| What `tape.js` couldn't read, while a card request is out: it ends
that request, said as out of turn.
-}
garbled : String -> Model -> Maybe ( Model, List Request )
garbled what model =
    reply (Unexpected what) model


{-| A reply wait run out: if it is the newest and a card request is out,
that request ends unanswered.
-}
timedOut : Int -> Model -> Maybe ( Model, List Request )
timedOut tick ((Model fields) as model) =
    if tick /= fields.tick then
        Nothing

    else
        case fields.console of
            Listing _ ->
                Just ( idle (withCard (ReadFailed ListNoAnswer) model), [] )

            Removing entry ->
                Just ( idle (withCard (Read (shownOf fields.card) (Kept entry.stem RmNoAnswer)) model), [] )

            Idle ->
                Nothing

            Draining _ ->
                Nothing

            Settling _ ->
                Nothing
