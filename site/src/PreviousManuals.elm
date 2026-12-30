-- SPDX-License-Identifier: GPL-3.0-or-later


module PreviousManuals exposing (Previous, all, href, view)

{-| Each older release's manual, on GitHub at its tag, for a unit still on
that firmware. Newest first. At a release, add the outgoing version here.
-}

import Href exposing (Href)
import Html exposing (Html)
import Html.Attributes as Attr


{-| A release (`0.4.0`) and where its manual sits in the repository at
that release's tag.
-}
type alias Previous =
    { version : String
    , path : List String
    }


all : List Previous
all =
    [ { version = "0.4.1", path = [ "manual", "preenfm3", "0.4" ] }
    , { version = "0.4.0", path = [ "manual", "preenfm3", "0.4" ] }
    , { version = "0.3.0", path = [ "docs" ] }
    , { version = "0.2.0", path = [ "docs" ] }
    , { version = "0.1.0", path = [ "docs" ] }
    ]


href : Previous -> Href
href previous =
    Href.repo ([ "tree", "v" ++ previous.version ] ++ previous.path)


view : Html msg
view =
    Html.p [ Attr.class "source" ]
        (Html.span [ Attr.class "label" ] [ Html.text "Previous manuals " ]
            :: List.intersperse (Html.text " · ")
                (List.map
                    (\previous -> Html.a [ Attr.href (Href.toString (href previous)) ] [ Html.text previous.version ])
                    all
                )
        )
