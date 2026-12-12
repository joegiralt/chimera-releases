-- SPDX-License-Identifier: GPL-3.0-or-later


module PaceTest exposing (suite)

{-| The connecting clock on a busy host: a late tick yields to what is
queued, and a halt needs a silence counted from the last line heard.
-}

import Expect
import Model exposing (Msg(..))
import ModelSteps exposing (at, feed, hashOf, missed, stepSends, tick)
import Protocol exposing (Command(..), SchemaId(..))
import Test exposing (Test, describe, test)
import Transport exposing (Link(..))
import Unit exposing (Engine(..))
import Wire exposing (page)


{-| A hash for ALGO: these tests never read its pages to the end.
-}
algoHash : String
algoHash =
    hashOf [ "page 0 A of 2" ]


{-| Connected and describing ALGO, page 0 asked at 66 ms.
-}
describingAlgo : Model.Model
describingAlgo =
    Model.init
        |> Model.step (LinkChanged Open)
        |> Tuple.first
        |> tick 0
        |> Tuple.first
        |> feed [ "ed hello 4 b part 1 ALGO", "OK" ]
        |> tick 33
        |> Tuple.first
        |> feed [ "schema ALGO 2 " ++ algoHash, "OK" ]
        |> missed (EngineSchema Algo) algoHash
        |> tick 66
        |> Tuple.first


suite : Test
suite =
    describe "the connecting clock"
        [ test "a_late_tick_waits_for_an_answer_already_queued" <|
            \_ ->
                let
                    -- The page stalled past the timeout, page 0's answer queued behind the timer.
                    stalled : Model.Model
                    stalled =
                        describingAlgo |> stepSends (Tick (at 3100)) |> Tuple.first
                in
                Expect.all
                    [ \x -> Expect.equal Nothing (Model.notice x)
                    , \x -> Expect.equal [ Describe (EngineSchema Algo) (page 1) ] (x |> feed [ "page 0 A of 2", "panel A -", "OK" ] |> tick 3133 |> Tuple.second)
                    ]
                    stalled
        , test "a_second_late_tick_in_a_row_judges_the_wait" <|
            \_ ->
                describingAlgo
                    |> stepSends (Tick (at 3100))
                    |> Tuple.first
                    |> stepSends (Tick (at 6200))
                    |> Tuple.first
                    |> Model.notice
                    |> Expect.equal (Just "THE UNIT STOPPED ANSWERING")
        , test "a_wait_counts_from_the_last_line_heard" <|
            \_ ->
                let
                    -- Page 0's answer begins at 2 s, then its bytes stall.
                    begun : Model.Model
                    begun =
                        describingAlgo |> tick 2000 |> Tuple.first |> feed [ "page 0 A of 2" ]
                in
                Expect.all
                    [ \x -> Expect.equal Nothing (tick 4100 x |> Tuple.first |> Model.notice)
                    , \x -> Expect.equal (Just "THE UNIT STOPPED ANSWERING") (tick 4100 x |> Tuple.first |> tick 5100 |> Tuple.first |> Model.notice)
                    ]
                    begun
        ]
