-- SPDX-License-Identifier: GPL-3.0-or-later


module NotFound exposing (alt, view)

{-| The page for an address the site has no page at.
-}

import Href
import Html exposing (Html)
import Html.Attributes as Attr
import Route exposing (Base, Route(..))


{-| The figure's description, for a screen reader.
-}
alt : String
alt =
    "Hastur, the King in Yellow, crowned and faceless but for two eyes, in a tattered yellow robe with tentacles under its hem. He is studying a map. Behind him, Carcosa across the lake, under a crescent moon."


view : Base -> List (Html msg)
view base =
    [ Html.div [ Attr.class "lost" ]
        [ Html.div [ Attr.class "king", Attr.attribute "role" "img", Attr.attribute "aria-label" alt ] []
        , Html.div []
            [ Html.h1 [] [ Html.text "Uh-oh." ]
            , Html.p [ Attr.class "lede" ] [ Html.text "The thing you're looking for can't be found." ]
            , Html.p [] [ Html.text "The King in Yellow has looked everywhere, even in Carcosa. It isn't there either." ]
            , Html.p [ Attr.class "ways" ]
                [ Html.a [ Attr.href (Href.toString (Route.href base Home)) ] [ Html.text "Back to the start" ]
                , Html.a [ Attr.href (Href.toString (Route.href base Guides)) ] [ Html.text "Browse the guides" ]
                ]
            ]
        ]
    ]
