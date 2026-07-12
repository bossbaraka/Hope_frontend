import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../i18n/translations'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('hope-lang') || 'ar')

  useEffect(() => {
    const dir = translations[lang].dir
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem('hope-lang', lang)
  }, [lang])

  useEffect(() => {
    // Dark mode only — always on.
    document.documentElement.classList.add('dark')
  }, [])

  const toggleLang = () => setLang((l) => (l === 'ar' ? 'en' : 'ar'))

  const t = translations[lang]

  return (
    <AppContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}