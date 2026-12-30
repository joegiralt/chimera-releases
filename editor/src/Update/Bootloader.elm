-- SPDX-License-Identifier: GPL-3.0-or-later


module Update.Bootloader exposing (Bootloader(..), fromStatus, tested, untested)

{-| The stock bootloader in front of Chimera, as `status` names it (ADR
0422, firmware 0.4.2 on, bank 2 open): `bootloader <M.mm|unknown>
crc=<hex>`. The firmware only reports; the update judges it against the
bootloaders it is tested behind, as `chimera-usb.py update` does.
-}


type Bootloader
    = Named String
      -- Sector 0 holds no bootloader title the firmware can read.
    | Unread


{-| The bootloaders an update is tested behind on a unit: chimera-usb.py's
`TESTED_BOOTLOADERS`, kept the same.
-}
tested : List String
tested =
    [ "1.09", "1.10", "1.11" ]


{-| `status`'s bootloader line, its second word; none where there is no
line (firmware before 0.4.2, or bank 2 closed: it can't say).
-}
fromStatus : List String -> Maybe Bootloader
fromStatus lines =
    lines
        |> List.filterMap
            (\line ->
                case String.words line of
                    "bootloader" :: "unknown" :: _ ->
                        Just Unread

                    "bootloader" :: version :: _ ->
                        Just (Named version)

                    _ ->
                        Nothing
            )
        |> List.head


{-| The bootloader the update refuses to write behind: one named, and not
tested. A unit that can't say goes on, as the script does.
-}
untested : Maybe Bootloader -> Maybe Bootloader
untested maybeLoader =
    case maybeLoader of
        Just (Named version) ->
            if List.member version tested then
                Nothing

            else
                Just (Named version)

        Just Unread ->
            Just Unread

        Nothing ->
            Nothing
