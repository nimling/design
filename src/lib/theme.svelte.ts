type Theme = 'light' | 'dark'

const root = document.documentElement

export const theme = $state<{ current: Theme }>({
  current: root.dataset.theme === 'dark' ? 'dark' : 'light',
})

export const toggleTheme = () => {
  theme.current = theme.current === 'dark' ? 'light' : 'dark'
  root.dataset.theme = theme.current
  root.classList.toggle('dark', theme.current === 'dark')
  localStorage.setItem('theme', theme.current)
}
