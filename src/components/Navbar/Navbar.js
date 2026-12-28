import React from "react"
import styled from "@emotion/styled"

import { rhythm } from "../../utils/typography"
import colors from "../../styles/colors"

import NavbarLinks from "./NavbarLinks"
import ThemeToggle from "./ThemeToggle"

const NavbarElement = styled.nav`
position: sticky;
top: 0;
z-index: 1;
background-color: ${colors.background};
border-top: ${rhythm(0.25)} solid ${colors.primaryFill};
padding: ${rhythm(0.5)} 0 ${rhythm(0.75)} 0;
box-shadow: 0 2px 6px ${colors.navbarShadow};
`

const NavbarContainer = styled.div`
display: flex;
flex-direction: row;
justify-content: space-between;
flex-wrap: wrap;
max-width: 768px;
margin: 0 auto;
padding: 0 ${rhythm(1)};
`

const NavbarTitle = styled.h3`
font-style: normal;
display: inline-block;
margin-bottom: 0;
margin-right: auto;
margin-top: ${rhythm(0.25)};

@media (max-width: 639px) {
  order: -1;
}
`

const NavbarLinksContainer = styled.div`
display: flex;
align-items: center;
margin-top: ${rhythm(0.25)};
flex-wrap: wrap;
justify-content: flex-start;

@media (max-width: 639px) {
  flex-basis: 100%;
}

/* The links stay left justified at every width. The gap scales with the
   viewport on the same 320px to 480px ramp as the link type, so the row keeps
   its proportions as it shrinks. At 320px the gap holds at 0.75rem, which
   leaves 13px of the row unused. */
gap: clamp(${rhythm(0.5)}, ${rhythm(-0.5)} + 8.4375vw, ${rhythm(1)});
`

/* Phones put the links on their own row. The toggle then sits beside the title,
   not below the links. The button is taller than the text beside it, so the
   vertical margins absorb that and the navbar keeps its height. The right
   margin lines the 20px icon up with the edge of the content. */
const NavbarThemeToggle = styled(ThemeToggle)`
margin-top: calc(${rhythm(0.25)} - 0.25rem);
margin-right: calc((20px - 2rem) / 2);
margin-bottom: -0.3rem;
margin-left: ${rhythm(0.5)};

@media (max-width: 639px) {
  order: -1;
  margin-left: auto;
}
`

const Navbar = props => {
  return (
    <NavbarElement>
      <NavbarContainer>
        <NavbarTitle>{props.navbarTitle}</NavbarTitle>
        <NavbarLinksContainer>
          <NavbarLinks></NavbarLinks>
        </NavbarLinksContainer>
        <NavbarThemeToggle />
      </NavbarContainer>
    </NavbarElement>
  )
}

export default Navbar
