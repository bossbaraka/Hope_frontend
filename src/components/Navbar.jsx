import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { HiOutlineSun, HiOutlineMoon, HiOutlineMenu, HiOutlineX, HiOutlineGlobeAlt } from 'react-icons/hi'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const { t, lang, toggleLang, theme, toggleTheme } = useApp()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/campaigns', label: t.nav.campaigns },
    { to: '/stories', label: t.nav.stories },
    { to: '/reports', label: t.nav.reports },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-50 glass">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-800 text-[--color-primary]">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[--color-primary] text-white text-sm font-800">HC</span>
          <span className="hidden sm:inline">{lang === 'ar' ? 'أمل لكل طفل' : 'Hope For Every Child'}</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-[--color-primary] ${
                  isActive ? 'text-[--color-primary]' : 'text-[--color-secondary] dark:text-slate-300'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className="flex h-9 items-center gap-1 rounded-full border border-slate-200 px-3 text-xs font-semibold text-[--color-secondary] hover:border-[--color-primary] hover:text-[--color-primary] dark:border-slate-700 dark:text-slate-300"
          >
            <HiOutlineGlobeAlt className="h-4 w-4" />
            {lang === 'ar' ? 'EN' : 'ع'}
          </button>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[--color-secondary] hover:border-[--color-primary] hover:text-[--color-primary] dark:border-slate-700 dark:text-slate-300"
          >
            {theme === 'light' ? <HiOutlineMoon className="h-4 w-4" /> : <HiOutlineSun className="h-4 w-4" />}
          </button>
          <Link
            to="/donate"
            className="hidden rounded-full bg-[--color-primary] px-5 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-transform hover:-translate-y-0.5 hover:shadow-lg sm:inline-block"
          >
            {t.nav.donate}
          </Link>
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full text-[--color-secondary] md:hidden dark:text-slate-300"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <HiOutlineX className="h-6 w-6" /> : <HiOutlineMenu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 border-t border-slate-200 px-5 py-3 md:hidden dark:border-slate-700">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[--color-secondary] hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/donate"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-[--color-primary] px-5 py-2 text-center text-sm font-semibold text-white"
          >
            {t.nav.donate}
          </Link>
        </div>
      )}
    </header>
  )
}
