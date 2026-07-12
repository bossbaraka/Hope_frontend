import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../i18n/translations'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('hope-lang') || 'ar')
  const [theme, setTheme] = useState(() => localStorage.getItem('hope-theme') || 'light')

  useEffect(() => {
    const dir = translations[lang].dir
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem('hope-lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('hope-theme', theme)
  }, [theme])

  const toggleLang = () => setLang((l) => (l === 'ar' ? 'en' : 'ar'))
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  const t = translations[lang]

  return (
    <AppContext.Provider value={{ lang, setLang, toggleLang, theme, toggleTheme, t }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
