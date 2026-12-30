-- SPDX-License-Identifier: GPL-3.0-or-later


module UpdateBootloaderTest exposing (suite)

{-| The update and the stock bootloader (`status`'s `bootloader` line, 0.4.2
on): an untested one refuses the write; Chimera 0.4.1 behind 1.10, whose
`dfu` only restarts the synth, is told to enter update mode by hand.
-}

import Expect
import Html
import Test exposing (Test, describe, test)
import Test.Html.Query as Query
import Test.Html.Selector as Sel
import Ui.Page as Page
import Ui.Tokens as Tokens
import Update
import Update.Bootloader exposing (Bootloader(..))
import Update.Read
import Update.Step
import Update.Types exposing (Answer(..), Bk2(..), Device(..), Event(..), Flash(..), Msg(..), PreFail(..), PreRun(..), Release, ReleaseState(..), Request(..), Run(..), Source(..), Stage(..), Ticket(..), UnitNow)
import Update.View


rel : Release
rel =
    { version = "0.4.2 abcd1234", seal = "0123456789abcdef", format = 2, binSize = 900000, bk2Size = 1048576, binSha = "b1n", bk2Sha = "b2k", binCrc = "0a1b2c3d", source = Latest }


idA : String
idA =
    "0034002b3138510a37363337"


{-| A 0.4.1 unit's status, with `extra` lines after its `unit` line.
-}
lines041 : List String -> List String
lines041 extra =
    [ "firmware 0.4.1 release", "build 0.4.1 de07edf9", "protocol 4", "state SAVED", "bank2 open 0.4.1 de07edf9 seal=ffffffffffffffff", "selfupdate 1", "unit " ++ idA ] ++ extra


said : List String -> Answer
said lines =
    Said lines "OK"


events : List Event -> Update.Types.Model -> Update.Types.Model
events arriving model =
    List.foldl (\event acc -> Update.Step.step event acc |> Tuple.first) model arriving


hands : List Msg -> Update.Types.Model -> Update.Types.Model
hands msgs model =
    List.foldl (\msg acc -> Update.update msg acc |> (\( next, _, _ ) -> next)) model msgs


steps : List Event -> Update.Types.Model -> ( Stage, List Request )
steps arriving model =
    List.foldl (\event ( acc, reqs ) -> Update.Step.step event acc |> Tuple.mapSecond ((++) reqs)) ( model, [] ) arriving
        |> Tuple.mapFirst Update.stage


{-| The panel open on a unit with `lines` for its status, START and GO pressed: CHECKING.
-}
startedOn : List String -> Update.Types.Model
startedOn lines =
    events [ Begun { open = True, webusb = True, windows = False }, Answered TStatus (said lines), ReleaseIs (Ok rel) ] (Tuple.first Update.begin) |> hands [ Start, Go ]


{-| A 0.4.1 unit whose own install was refused, then USE UPDATE MODE (DFU):
CHECKING again, on the DFU path.
-}
viaDfu : Update.Types.Model
viaDfu =
    events [ Answered TStatus (said (lines041 [])), Answered TPut (Said [] "OK"), Answered TPutBin (Said [] "OK"), Answered TSelf (Said [] "ERR bank1: card read failed") ] (startedOn (lines041 []))
        |> hands [ UseDfu ]


{-| `viaDfu` through `dfu`'s OK and a search that found no device.
-}
noDevice : Update.Types.Model
noDevice =
    events [ Answered TStatus (said (lines041 [])), Answered TPut (Said [] "OK"), Answered TDfu (Said [] "OK"), DeviceIs NotFound ] viaDfu


{-| The unit as the DFU path carries it: its own install no longer chosen.
-}
dfuUnit : UnitNow
dfuUnit =
    let
        read : UnitNow
        read =
            Update.Read.readStatus (lines041 [])
    in
    { read | selfUpdate = Nothing }


shown : Update.Types.Model -> Query.Single Msg
shown model =
    Update.View.view (\_ -> Close) identity (Page.init Tokens.Day) model |> List.singleton |> Html.div [] |> Query.fromHtml


suite : Test
suite =
    describe "Update and the stock bootloader"
        [ describe "status's bootloader line"
            [ test "its_second_word_is_the_version_and_the_rest_is_ignored" <|
                \_ ->
                    Expect.equal [ Just (Named "1.10"), Just (Named "1.09"), Just Unread, Nothing, Nothing ]
                        (List.map (\line -> (Update.Read.readStatus [ "build 0.4.2 abcd1234", line ]).bootloader)
                            [ "bootloader 1.10 crc=81164d20", "bootloader 1.09 crc=0badf00d size=131072", "bootloader unknown crc=00000000", "bootloader", "bootloaders 1.10" ]
                        )
            , test "the_other_lines_still_read_beside_it" <|
                \_ ->
                    let
                        read : UnitNow
                        read =
                            Update.Read.readStatus (lines041 [ "bank1 last ok 0a1b2c3d", "bootloader 1.10 crc=81164d20" ])
                    in
                    Expect.equal ( Just { version = 1 }, Just idA, Just (Named "1.10") ) ( read.selfUpdate, read.unit, read.bootloader )
            , test "no_line_is_firmware_that_cant_say" <|
                \_ -> Expect.equal Nothing (Update.Read.readStatus (lines041 [])).bootloader
            , test "the_tested_list_is_chimera_usbs" <|
                \_ -> Expect.equal [ "1.09", "1.10", "1.11" ] Update.Bootloader.tested
            ]
        , describe "an untested bootloader: nothing written"
            [ test "checking_behind_1_12_stops_before_the_copy" <|
                \_ ->
                    let
                        lines : List String
                        lines =
                            lines041 [ "bootloader 1.12 crc=81164d20" ]
                    in
                    Expect.equal ( StoppedBefore (Update.Read.readStatus lines) rel (UntestedBootloader (Named "1.12")), [] )
                        (steps [ Answered TStatus (said lines) ] (startedOn lines))
            , test "an_unknown_one_stops_too" <|
                \_ ->
                    let
                        lines : List String
                        lines =
                            lines041 [ "bootloader unknown crc=00000000" ]
                    in
                    Expect.equal (StoppedBefore (Update.Read.readStatus lines) rel (UntestedBootloader Unread))
                        (steps [ Answered TStatus (said lines) ] (startedOn lines) |> Tuple.first)
            , test "behind_1_09_1_10_1_11_and_with_no_line_it_goes_on" <|
                \_ ->
                    Expect.equal (List.repeat 4 [ Put rel (Just idA) ])
                        (List.map (\lines -> steps [ Answered TStatus (said lines) ] (startedOn lines) |> Tuple.second)
                            [ lines041 [ "bootloader 1.09 crc=0badf00d" ], lines041 [ "bootloader 1.10 crc=81164d20" ], lines041 [ "bootloader 1.11 crc=c31a5dbc" ], lines041 [] ]
                        )
            , test "the_page_says_which_and_what_is_tested" <|
                \_ ->
                    let
                        lines : List String
                        lines =
                            lines041 [ "bootloader 1.12 crc=81164d20" ]
                    in
                    events [ Answered TStatus (said lines) ] (startedOn lines)
                        |> shown
                        |> Query.has [ Sel.containing [ Sel.text "The unit runs bootloader 1.12, and this update is tested behind 1.09, 1.10, 1.11 only: nothing flashed." ] ]
            , test "try_again_checks_once_more" <|
                \_ ->
                    let
                        lines : List String
                        lines =
                            lines041 [ "bootloader 1.12 crc=81164d20" ]
                    in
                    Expect.equal [ Ask TStatus "status" 2000 0 (Just idA) ]
                        (Update.press TryAgain (events [ Answered TStatus (said lines) ] (startedOn lines)) |> Tuple.second)
            ]
        , describe "0.4.1 behind 1.10: dfu restarts the synth"
            [ test "no_device_from_a_unit_that_names_itself_but_no_bootloader_waits_for_its_console" <|
                \_ ->
                    Expect.equal ( Running dfuUnit rel (Pre (ProbingConsole Staged)), [ Back 5 False (Just idA) ] )
                        (Update.Step.step (DeviceIs NotFound) (events [ Answered TStatus (said (lines041 [])), Answered TPut (Said [] "OK"), Answered TDfu (Said [] "OK") ] viaDfu) |> Tuple.mapFirst Update.stage)
            , test "the_same_unit_back_with_no_bootloader_line_is_entered_by_hand" <|
                \_ ->
                    Expect.equal ( Running dfuUnit rel (Pre (EnterByHand Staged)), [] )
                        (steps [ BackDone (Ok (said (lines041 []))) ] noDevice)
            , test "no_console_back_is_the_pick_as_before" <|
                \_ ->
                    Expect.equal ( Running dfuUnit rel (Pre (PickingDevice { bk2 = Staged, flash = Untouched })), [] )
                        (steps [ BackDone (Err "off") ] noDevice)
            , test "back_naming_a_bootloader_or_another_unit_is_the_pick_as_before" <|
                \_ ->
                    Expect.equal [ Pre (PickingDevice { bk2 = Staged, flash = Untouched }), Pre (PickingDevice { bk2 = Staged, flash = Untouched }) ]
                        (List.filterMap (\lines -> steps [ BackDone (Ok (said lines)) ] noDevice |> Tuple.first |> Update.Types.runningOf |> Maybe.map (\( _, _, run ) -> run))
                            [ lines041 [ "bootloader 1.09 crc=0badf00d" ]
                            , List.map (String.replace idA "0011002233445566778899aa") (lines041 [])
                            ]
                        )
            , test "a_unit_that_cant_name_itself_or_names_its_bootloader_is_picked_at_once" <|
                \_ ->
                    let
                        nameless : List String
                        nameless =
                            [ "build 0.4.0 de07edf9", "state SAVED", "bank2 open 0.4.0 de07edf9 seal=ffffffffffffffff" ]

                        named : List String
                        named =
                            [ "build 0.4.0 de07edf9", "state SAVED", "bank2 open 0.4.0 de07edf9 seal=ffffffffffffffff", "unit " ++ idA, "bootloader 1.09 crc=0badf00d" ]
                    in
                    Expect.equal [ [], [] ]
                        (List.map (\lines -> Update.Step.step (DeviceIs NotFound) (events [ Answered TStatus (said lines), Answered TPut (Said [] "OK"), Answered TDfu (Said [] "OK") ] (startedOn lines)) |> Tuple.second) [ nameless, named ])
            , test "the_page_says_how_to_enter_update_mode" <|
                \_ ->
                    events [ BackDone (Ok (said (lines041 []))) ] noDevice
                        |> shown
                        |> Query.has [ Sel.containing [ Sel.text "Behind bootloader 1.10 or 1.11, Chimera 0.4.1 can't enter update mode itself: turn the unit off, hold MENU while turning it on, press button 2 (DFU Mode), then choose the device." ] ]
            , test "choose_update_device_picks_it_and_the_flash_is_untouched" <|
                \_ ->
                    Expect.equal ( Running dfuUnit rel (Pre (PickingDevice { bk2 = Staged, flash = Untouched })), [ PickDevice ] )
                        (Update.press Pick (events [ BackDone (Ok (said (lines041 []))) ] noDevice) |> Tuple.mapFirst Update.stage)
            , test "cancel_is_back_to_the_offer_nothing_written" <|
                \_ ->
                    Expect.equal ( Ready dfuUnit (Got rel), [] )
                        (Update.press Cancel (events [ BackDone (Ok (said (lines041 []))) ] noDevice) |> Tuple.mapFirst Update.stage)
            , test "the_tab_is_held_while_it_waits" <|
                \_ -> Expect.equal [ True, True ] [ Update.holding noDevice, Update.holding (events [ BackDone (Ok (said (lines041 []))) ] noDevice) ]
            ]
        ]
