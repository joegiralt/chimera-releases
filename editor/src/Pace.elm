module Pace exposing (Pace(..), answerTimeoutMs, next, stalled, timedOut)

{-| The editor's clock on the link, and whether it can judge a wait.

A tick that comes late says the page was busy, not that the unit was silent:
an answer may sit queued behind the timer. Such a tick yields, so what arrived
is read first; the tick after it judges, late or not, so a hidden tab (its
timers slowed to one a second) still sees a unit that stopped answering.

A line is heard at the time of the last tick, not when it arrived: the page
has no other clock. In a hidden tab that tick can be a second old, so a halt
there can come after as little as 2 s of true silence, not 3. Every line
counts as heard, one the editor can't read too: the unit is speaking, and
the unreadable line is said on its own.

-}

import Time


type Pace
    = Steady
    | Yielded


{-| Later than this after the last tick, a tick is late: a quarter of the
answer timeout, and many polls.
-}
lateMs : Int
lateMs =
    250


{-| The pace after a tick `gapMs` after the last.
-}
next : Int -> Pace -> Pace
next gapMs pace =
    case pace of
        Steady ->
            if gapMs > lateMs then
                Yielded

            else
                Steady

        Yielded ->
            Steady


{-| A request unanswered this long has timed out. While connecting, a wait
with nothing heard for `haltMs` halts: a late `OK` could not be told from
the next request's, so it would skip a step. Following never halts. A `since` is asked once more with the last
number we did get, and no further until every answer owed (`owed`) has come;
the unit answers in order, so a late `OK` is only counted, and its `val` lines
are true, as the number only moves forward. An `OK` that leaves answers owed
restarts the clock (`leftover`): if the rest never come, the next timeout
counts them lost and asks afresh, as does a re-ask that is lost too. The unit
heals a lost answer on the next ask.

A recall from the cache gets the same clock: a store that never answers is
a miss, and the schema is described. So does the edits' window (`Flow`).

-}
answerTimeoutMs : Int
answerTimeoutMs =
    1000


{-| A halt is final, and a busy host can hold a live unit's bytes for 2 s.
-}
haltMs : Int
haltMs =
    3000


{-| At `now`, whether the request asked `at` has timed out.
-}
timedOut : Time.Posix -> Maybe Time.Posix -> Bool
timedOut now asked =
    asked |> Maybe.map (\at -> Time.posixToMillis now - Time.posixToMillis at >= answerTimeoutMs) |> Maybe.withDefault False


{-| At `now`, whether a request is owed with nothing heard since it was asked,
nor since the last line `heard`, for `haltMs`: a connecting halt.
-}
stalled : Time.Posix -> Maybe Time.Posix -> Time.Posix -> Bool
stalled now asked heard =
    asked |> Maybe.map (\at -> Time.posixToMillis now - max (Time.posixToMillis at) (Time.posixToMillis heard) >= haltMs) |> Maybe.withDefault False
