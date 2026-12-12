-- SPDX-License-Identifier: GPL-3.0-or-later


module ModelSteps exposing (at, awake, feed, hashOf, key, missed, stepSends, tick)

{-| Driving the model as a test does: its clock, the unit's lines, and the
lines it sends back.
-}

import Hash
import Model exposing (Effect(..), Msg(..))
import Pace exposing (Pace(..))
import Protocol exposing (Command, SchemaId)
import Time


at : Int -> Time.Posix
at =
    Time.millisToPosix


feed : List String -> Model.Model -> Model.Model
feed lines model =
    List.foldl (\line -> Model.step (Line line) >> Tuple.first) model lines


{-| The lines to the unit among a step's effects.
-}
sends : List Effect -> List Command
sends =
    List.filterMap
        (\effect ->
            case effect of
                Send outgoing ->
                    Just (Protocol.outgoingCommand outgoing)

                Recall _ ->
                    Nothing

                Keep _ _ ->
                    Nothing
        )


{-| A step, and the lines it sends.
-}
stepSends : Msg -> Model.Model -> ( Model.Model, List Command )
stepSends msg =
    Model.step msg >> Tuple.mapSecond sends


{-| A step on an awake page: a tick that yields for coming late (`Pace`) is
followed at once by the tick that judges.
-}
awake : Msg -> Model.Model -> ( Model.Model, List Command )
awake msg model =
    let
        ( stepped, sent ) =
            stepSends msg model
    in
    if stepped.pace == Yielded then
        stepSends msg stepped

    else
        ( stepped, sent )


tick : Int -> Model.Model -> ( Model.Model, List Command )
tick ms =
    awake (Tick (at ms))


{-| The hash the unit's `ed schema` gives a schema that describes as `lines`.
-}
hashOf : List String -> String
hashOf lines =
    Hash.toHex (Hash.ofLines lines)


{-| The cache had nothing for the schema being recalled.
-}
missed : SchemaId -> String -> Model.Model -> Model.Model
missed schema hash model =
    model |> Model.step (Recalled { key = key schema hash, lines = Nothing }) |> Tuple.first


key : SchemaId -> String -> String
key schema hash =
    "4/" ++ Protocol.schemaToken schema ++ "/" ++ hash
