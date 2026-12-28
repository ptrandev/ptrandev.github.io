import React from "react"
import styled from "@emotion/styled"
import { Global, css } from "@emotion/react"
import { useStaticQuery, graphql } from "gatsby"

import { rhythm } from "../utils/typography"
import colors, { themeStyles } from "../styles/colors"

import Navbar from "./Navbar/Navbar"
import Footer from "./Footer/Footer"

const Container = styled.div`
display: flex;
min-height: 100vh;
flex-direction: column;
`

const Content = styled.div`
margin: 0 auto;
width: 100%;
max-width: 768px;
padding: ${rhythm(1)};
padding-top: ${rhythm(1.5)};
flex: 1;

/* The navbar is sticky. This keeps a focused link or a linked heading from
   stopping underneath it. Phones have a two-row navbar. Do not replace this
   with scroll-padding on <html>: the page then jumps when focus moves into the
   navbar. */
a,
[id] {
  scroll-margin-top: ${rhythm(3.5)};

  @media (max-width: 639px) {
    scroll-margin-top: ${rhythm(4.75)};
  }
}
`

export default function Layout( props ) {
  // get current year in roman numerals
  const year = new Date().getFullYear();

  const romanize = (num) => {
    if (isNaN(num))
      return NaN;
    var digits = String(+num).split(""),
      key = ["", "C", "CC", "CCC", "CD", "D",
        "DC", "DCC", "DCCC", "CM",
        "", "X", "XX", "XXX", "XL", "L",
        "LX", "LXX", "LXXX", "XC",
        "", "I", "II", "III", "IV", "V",
        "VI", "VII", "VIII", "IX"],
      roman = "",
      i = 3;
    while (i--)
      roman = (key[+digits.pop() + (i * 10)] || "") + roman;
    return Array(+digits.join("") + 1).join("M") + roman;
  }

  const romanYear = romanize(year);

  const data = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
          }
        }
      }
    `
  )
  return (
    <div>
      <Global
        styles={css`
          ${themeStyles}

          * {
            box-sizing: border-box;
          }
          
          html {
            background-color: ${colors.background};
            color: ${colors.text};
          }
        `}
      />
      <Container>
        <Navbar
          navbarTitle={data.site.siteMetadata.title}
        />
        <Content>
          { props.children }
        </Content>
        <Footer
          CopyrightYear={romanYear}
        />
      </Container>
    </div>
  )
}
