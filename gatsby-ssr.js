/**
 * The Head API cannot set attributes on <html>, so the page language is set
 * here instead. This replaces what react-helmet used to do in the layout.
 *
 * The theme script is also added here, because it must run before the first
 * paint on every page.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-ssr/
 */
import React from "react"

import { themeScript } from "./src/utils/theme"

export const onRenderBody = ({ setHtmlAttributes, setHeadComponents }) => {
  setHtmlAttributes({ lang: `en` })
  setHeadComponents([
    <script key="theme" dangerouslySetInnerHTML={{ __html: themeScript }} />,
  ])
}
