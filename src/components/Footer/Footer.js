import React from "react"
import styled from "@emotion/styled"

import { rhythm } from "../../utils/typography"
import colors from "../../styles/colors"

import FooterLinks from "./FooterLinks"

const FooterElement = styled.footer`
background-color: ${colors.footerBackground};
color: ${colors.onFill};
flex-shrink: 0;
padding: ${rhythm(1)} 0;
`

const FooterContainer = styled.div`
display: flex;
flex-direction: row;
flex-wrap: wrap;
justify-content: space-between;
align-items: center;
max-width: 768px;
margin: 0 auto;
padding: 0 ${rhythm(1)};
`

const Copyright = styled.span`
margin-bottom: ${rhythm(0.25)};
`

const Footer = props => {
  return (
    <FooterElement>
      <FooterContainer>
        <div>
          <FooterLinks></FooterLinks>
        </div>
        <Copyright>© {props.CopyrightYear}</Copyright>
      </FooterContainer>
    </FooterElement>
  )
}

export default Footer