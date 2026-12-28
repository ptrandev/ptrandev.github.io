/**
 * The site follows the system theme by default. A visitor's own choice is
 * stored in localStorage and set as `data-theme` on <html>, where the rules in
 * src/styles/colors.js read it. No stored value means "follow the system".
 */
const STORAGE_KEY = 'theme'

/**
 * Runs inline in <head>, before the first paint, so that a stored choice never
 * flashes the other theme. localStorage throws when the browser blocks storage.
 */
export const themeScript = `(function () {
  try {
    var theme = localStorage.getItem('${STORAGE_KEY}')
    if (theme === 'light' || theme === 'dark') {
      document.documentElement.dataset.theme = theme
    }
  } catch (e) {}
})()`

const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)')

const applyChoice = choice => {
  if (choice === 'light' || choice === 'dark') {
    document.documentElement.dataset.theme = choice
  } else {
    delete document.documentElement.dataset.theme
  }
}

export const isDarkTheme = () => {
  const choice = document.documentElement.dataset.theme
  return choice ? choice === 'dark' : darkQuery().matches
}

/**
 * Switches to the other theme. When that theme is also the system theme, the
 * stored choice is removed, so the site follows the system again.
 */
export const toggleTheme = () => {
  const next = isDarkTheme() ? 'light' : 'dark'
  const system = darkQuery().matches ? 'dark' : 'light'
  const choice = next === system ? null : next

  applyChoice(choice)
  try {
    if (choice) {
      localStorage.setItem(STORAGE_KEY, choice)
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch (e) {
    // Storage is blocked. The choice still holds until the page reloads.
  }
}

/** Calls back when the system theme changes or another tab changes the choice. */
export const watchTheme = callback => {
  const query = darkQuery()
  const onStorage = event => {
    // The key is null when another tab clears all storage.
    if (event.key === STORAGE_KEY || event.key === null) {
      applyChoice(event.newValue)
      callback()
    }
  }

  query.addEventListener('change', callback)
  window.addEventListener('storage', onStorage)
  return () => {
    query.removeEventListener('change', callback)
    window.removeEventListener('storage', onStorage)
  }
}
