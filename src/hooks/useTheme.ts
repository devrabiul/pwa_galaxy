import { useUiStore } from '@/store/uiStore'

export function useTheme() {
  const { theme, toggleTheme, setTheme } = useUiStore()
  return { theme, isDark: theme === 'dark', toggleTheme, setTheme }
}
