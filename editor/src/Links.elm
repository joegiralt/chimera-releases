-- SPDX-License-Identifier: GPL-3.0-or-later


module Links exposing (bootloaderGuideUrl, downloadUrl, latestUrl)

{-| Where the editor sends the user for firmware.
-}


{-| Where to get the firmware this editor needs: the site's INSTALL & UPDATE
page (the latest release, and the steps that also update an older one).
-}
downloadUrl : String
downloadUrl =
    "https://joegiralt.github.io/chimera-releases/install"


latestUrl : String
latestUrl =
    "https://github.com/joegiralt/chimera-releases/releases/latest"


{-| The firmware's guide to the stock bootloaders it runs behind (1.09, 1.10
and 1.11): which one a unit has, moving between them.
-}
bootloaderGuideUrl : String
bootloaderGuideUrl =
    "https://github.com/joegiralt/chimera/blob/main/docs/guide/BOOTLOADER.md"
