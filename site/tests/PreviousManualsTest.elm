-- SPDX-License-Identifier: GPL-3.0-or-later


module PreviousManualsTest exposing (suite)

import Expect
import Href
import PreviousManuals
import Test exposing (Test, describe, test)
import Version


suite : Test
suite =
    describe "PreviousManuals"
        [ test "each release's manual at its tag" <|
            \_ ->
                List.map (PreviousManuals.href >> Href.toString) PreviousManuals.all
                    |> Expect.equal
                        [ "https://github.com/joegiralt/chimera-releases/tree/v0.4.1/manual/preenfm3/0.4"
                        , "https://github.com/joegiralt/chimera-releases/tree/v0.4.0/manual/preenfm3/0.4"
                        , "https://github.com/joegiralt/chimera-releases/tree/v0.3.0/docs"
                        , "https://github.com/joegiralt/chimera-releases/tree/v0.2.0/docs"
                        , "https://github.com/joegiralt/chimera-releases/tree/v0.1.0/docs"
                        ]
        , test "versions parse and run newest first" <|
            \_ ->
                let
                    versions : List Version.Version
                    versions =
                        List.filterMap (.version >> Version.fromTag) PreviousManuals.all
                in
                Expect.all
                    [ \parsed -> Expect.equal (List.length PreviousManuals.all) (List.length parsed)
                    , \parsed -> Expect.equal (List.reverse (List.sortWith Version.compare parsed)) parsed
                    ]
                    versions
        ]
