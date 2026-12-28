import React, { useEffect, useState } from "react"
import styled from "@emotion/styled"

import { LuMoon, LuSun } from "react-icons/lu"

import colors from "../../styles/colors"
import { isDarkTheme, toggleTheme, watchTheme } from "../../utils/theme"

const Toggle = styled.button`
display: flex;
align-items: center;
justify-content: center;
width: 2rem;
height: 2rem;
padding: 0;
border: none;
background: none;
color: ${colors.primary};
cursor: pointer;

:hover {
  color: ${colors.secondary};
}

/* The server cannot know the theme, so both icons render and CSS shows the
   correct one from the first paint. */
.sun {
  display: var(--show-in-dark);
}

.moon {
  display: var(--show-in-light);
}
`

const ThemeToggle = ({ className }) => {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const update = () => setIsDark(isDarkTheme())
    update()
    return watchTheme(update)
  }, [])

  const handleClick = () => {
    toggleTheme()
    setIsDark(isDarkTheme())
  }

  return (
    <Toggle
      className={className}
      type="button"
      aria-label="Dark mode"
      aria-pressed={isDark}
      title="Toggle dark mode"
      onClick={handleClick}
    >
      <LuSun className="sun" size="20" aria-hidden="true" />
      <LuMoon className="moon" size="20" aria-hidden="true" />
    </Toggle>
  )
}

export default ThemeToggle
