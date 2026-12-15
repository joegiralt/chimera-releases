-- SPDX-License-Identifier: GPL-3.0-or-later


module Tape.Types exposing
    ( Console(..)
    , Dropped(..)
    , Event(..)
    , Failure(..)
    , Hand(..)
    , Held
    , Js(..)
    , Link(..)
    , Model(..)
    , Msg(..)
    , Outcome(..)
    , Playback(..)
    , Request(..)
    , Send(..)
    , Stage(..)
    , Work(..)
    )

{-| TAPE import's states: a WAV held or not; a source made from it, being
made, or not yet; and once made, playing, going onto the card, or there.
A source that is sending can't be changed or remade: `Sending` holds the
source it sends.
-}

import Dict exposing (Dict)
import Json.Decode as D
import Tape.Card exposing (Card, CardHand, Entry, Factory)
import Tape.Reply exposing (PutError, Reply)
import Tape.Report exposing (Refusal, Shape, Source, Take)
import Tape.Settings exposing (Args, Rate, Settings, Top)


type Model
    = Model
        { stage : Stage
        , link : Link
        , console : Console
        , tick : Int
        , drains : Int
        , card : Card
        , factory : Factory

        -- The sources this panel sent, by stem: their names, for the list.
        , sent : Dict String String
        }


{-| The console after a copy: `Idle`, or `Draining` an aborted `put` (the
unit reads and drops what the host still sends, up to 5 s, then answers
`ERR put: aborted`). A new SEND waits for that answer, or for the drain's
time, so it can't be swallowed or take the old `put`'s answer as its own.
`Listing` and `Removing` are the card's own requests (`Tape.Card.Step`):
one starts only on an `Idle` console with no `put` out, and SEND only on an
`Idle` one, so one thing at a time is on the wire. Each has its own wait's
number, which nothing else on the page moves.
-}
type Console
    = Idle
      -- By its number: only its own wait ends it, whatever else moves the tick.
    | Draining Int
      -- The panel just took the link: a line still on its way to the editor
      -- is dropped, until none has come for `settleMs` (this wait's number).
    | Settling Int
      -- `ls tapes` out: the sources listed so far, newest first.
    | Listing Int (List Entry)
      -- `rm` out for this source.
    | Removing Int Entry
      -- A card request had no answer, or one out of turn: `abort` sent, which
      -- the unit refuses by name outside a `put`. It answers in order, so every
      -- line before that refusal is an old request's, and is dropped.
    | Resyncing


{-| Whether the editor's link to the unit was open when the panel took it:
a source can be made and heard without a unit, but only sent with one.
-}
type Link
    = Linked
    | Unlinked


type Stage
    = Opening
    | Empty Dropped
    | Reading String
    | Holding Held
    | Closing


{-| No WAV held: nothing tried yet, or the last file refused.
-}
type Dropped
    = Fresh
    | Unread String Refusal


type alias Held =
    { take : Take
    , settings : Settings
    , work : Work
    }


type Work
    = Unmade
      -- The conversion asked, by its number: only its answer is taken.
    | Making Int
    | Made Source Playback
    | Unmakeable Refusal
    | Sending Source Send
    | Sent Source Outcome


type Playback
    = Silent
    | Playing


{-| Where a `put` is: asked, a chunk out awaiting its `ACK` (by index), or
every chunk taken and the read back and seal awaited.
-}
type Send
    = Asking
    | Chunk Int
    | Sealing


type Outcome
    = Landed
    | AlreadyThere
    | Failed Failure


type Failure
    = UnitRefused PutError
    | UnitBusy
    | NoAnswer
    | LinkGone
    | OutOfTurn String


type Msg
    = FromJs D.Value
    | Hand Hand
    | TimedOut Int
    | QuietOver Int


{-| A hand on the page.
-}
type Hand
    = Choose
    | SetRate Rate
    | SetStart String
    | SetEnd String
    | SetName String
    | SetShape Shape
    | SetCycle String
    | SetFrames String
    | SetTop Top
    | Make
    | Play
    | Stop
    | SendIt
    | Close
    | OnCard CardHand


{-| What `tape.js` says.
-}
type Event
    = Begun Bool
    | Picked String
    | PickCancelled
    | Loaded String (Result Refusal Take)
    | Converted Int (Result Refusal Source)
    | PlayEnded
    | Line Reply
    | LinkLost
    | Ended String
      -- The kit's `factory-tapes.txt`, parsed, or why it couldn't be.
    | FactoryRead (Result String (Dict String String))
    | Garbled String


{-| What is asked: of `tape.js`, or Elm's own waits, each ending in
`TimedOut` with its tick: `Await`, a reply due within `replyWaitMs`;
`AwaitCard`, a listing's or a delete's by its own number, as long, ending in
`QuietOver`; `AwaitQuiet`, an aborted `put`'s drain by its number, `drainMs`, ending
in `QuietOver`; `AwaitSettle`, the console's settling by its number,
`settleMs`, ending in `QuietOver` too.
-}
type Request
    = ToJs Js
    | Await Int
    | AwaitCard Int
    | AwaitQuiet Int
    | AwaitSettle Int


{-| What `tape.js` is asked to do.
-}
type Js
    = Begin
    | ChooseFile
    | ReadFile
    | Convert Int Args
    | StartPlay
    | StopPlay
    | SendLine String
    | SendChunk Int
      -- The chunk being written stopped, then `abort` sent.
    | Abort
    | End
