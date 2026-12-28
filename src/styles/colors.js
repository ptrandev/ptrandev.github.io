/**
 * Every color on the site. Each key exists in both palettes and becomes a CSS
 * variable, so a component that uses `colors.text` follows the active theme.
 *
 * `primary` and `secondary` are for text, icons, and borders on the page.
 * `primaryFill` and `secondaryFill` are for areas that sit behind `onFill`
 * text. Dark mode needs the two to differ to keep both readable.
 */
export const palettes = {
  light: {
    background: '#f1f1f1',
    surface: '#fff',
    text: '#191919',
    mutedText: '#515151',
    quoteText: 'hsla(0, 0%, 0%, 0.59)',
    border: 'hsla(0, 0%, 0%, 0.2)',
    subtleBorder: 'hsla(0, 0%, 0%, 0.12)',
    codeBackground: '#e1e5f3',
    primary: '#3a4de8',
    secondary: '#E32665',
    primaryFill: '#3a4de8',
    secondaryFill: '#E32665',
    onFill: '#f1f1f1',
    footerBackground: '#191919',
    navbarShadow: 'rgba(0, 0, 0, 0.07)',
    cardShadow: 'rgba(0, 0, 0, 0.075)',
    cardHoverShadow: 'rgba(0, 0, 0, 0.15)',
  },
  dark: {
    background: '#191919',
    surface: '#242424',
    text: '#f1f1f1',
    mutedText: '#b0b0b0',
    quoteText: 'hsla(0, 0%, 100%, 0.7)',
    border: 'hsla(0, 0%, 100%, 0.2)',
    subtleBorder: 'hsla(0, 0%, 100%, 0.12)',
    codeBackground: '#2e3350',
    primary: '#9aa5ff',
    secondary: '#ff7aa2',
    primaryFill: '#3a4de8',
    secondaryFill: '#E32665',
    onFill: '#f1f1f1',
    footerBackground: '#101010',
    navbarShadow: 'rgba(0, 0, 0, 0.35)',
    cardShadow: 'rgba(0, 0, 0, 0.3)',
    cardHoverShadow: 'rgba(0, 0, 0, 0.5)',
  },
}

const variableName = key =>
  `--color-${key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}`

const colors = Object.fromEntries(
  Object.keys(palettes.light).map(key => [key, `var(${variableName(key)})`])
)

const declarations = theme => `
  color-scheme: ${theme};
  --show-in-light: ${theme === 'light' ? 'block' : 'none'};
  --show-in-dark: ${theme === 'dark' ? 'block' : 'none'};
  ${Object.entries(palettes[theme])
    .map(([key, value]) => `${variableName(key)}: ${value};`)
    .join('\n  ')}
`

/**
 * Light is the base. Dark applies when the system asks for it, unless the
 * visitor chose a theme, which sets `data-theme` on <html>. The dark rules are
 * limited to screens so that pages always print dark text on white paper.
 */
export const themeStyles = `
:root { ${declarations('light')} }

@media screen and (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) { ${declarations('dark')} }
}

@media screen {
  :root[data-theme='dark'] { ${declarations('dark')} }
}
`

export default colors
