module Pace exposing (Pace(..), next)

{-| Whether the editor's clock can judge a wait. A tick that comes late says
the page was busy, not that the unit was silent: an answer may sit queued
behind the timer. Such a tick yields, so what arrived is read first; the tick
after it judges, late or not, so a hidden tab (its timers slowed to one a
second) still sees a unit that stopped answering.
-}


type Pace
    = Steady
    | Yielded


{-| Later than this after the last tick, a tick is late: a quarter of the
editor's 1 s answer timeout, and many polls.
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
