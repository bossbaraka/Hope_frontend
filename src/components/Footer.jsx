import { Link } from 'react-router-dom'
import { HiOutlineMail } from 'react-icons/hi'
import { FaTwitter, FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa'
import { useApp } from '../context/AppContext'

export default function Footer() {
  const { t, lang } = useApp()

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1220]">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2 font-display text-lg font-800 text-[--color-primary]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[--color-primary] text-white text-sm">HC</span>
              {lang === 'ar' ? 'أمل لكل طفل' : 'Hope For Every Child'}
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">{t.footer.tagline}</p>
            <div className="mt-4 flex gap-3">
              {[FaTwitter, FaInstagram, FaFacebookF, FaLinkedinIn].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-[--color-primary] hover:text-white dark:bg-slate-800 dark:text-slate-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-display text-sm font-700 text-[--color-secondary] dark:text-white">{t.footer.quickLinks}</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link className="hover:text-[--color-primary]" to="/campaigns">{t.nav.campaigns}</Link></li>
              <li><Link className="hover:text-[--color-primary]" to="/stories">{t.nav.stories}</Link></li>
              <li><Link className="hover:text-[--color-primary]" to="/reports">{t.nav.reports}</Link></li>
              <li><Link className="hover:text-[--color-primary]" to="/contact">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-sm font-700 text-[--color-secondary] dark:text-white">{t.footer.legal}</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link className="hover:text-[--color-primary]" to="/privacy">{t.footer.privacy}</Link></li>
              <li><Link className="hover:text-[--color-primary]" to="/terms">{t.footer.terms}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-sm font-700 text-[--color-secondary] dark:text-white">{t.footer.newsletter}</h4>
            <form className="flex overflow-hidden rounded-full border border-slate-200 dark:border-slate-700" onSubmit={(e) => e.preventDefault()}>
              <span className="flex items-center px-3 text-slate-400">
                <HiOutlineMail className="h-4 w-4" />
              </span>
              <input
                type="email"
                placeholder="email@example.com"
                className="w-full bg-transparent py-2 text-sm outline-none"
              />
              <button className="whitespace-nowrap bg-[--color-primary] px-4 text-sm font-semibold text-white">
                {t.footer.newsletterCta}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-xs text-slate-400 dark:border-slate-800">
          © {new Date().getFullYear()} Hope For Every Child — {t.footer.rights}.
        </div>
      </div>
    </footer>
  )
}
