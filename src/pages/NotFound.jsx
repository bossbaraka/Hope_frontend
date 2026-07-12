import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function NotFound() {
  const { lang } = useApp()
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-6xl font-800 text-[--color-primary]">404</p>
      <h1 className="mt-3 font-display text-xl font-700 text-[--color-secondary] dark:text-white">
        {lang === 'ar' ? 'الصفحة غير موجودة' : 'Page not found'}
      </h1>
      <Link to="/" className="mt-6 rounded-full bg-[--color-primary] px-6 py-3 text-sm font-700 text-white">
        {lang === 'ar' ? 'العودة للرئيسية' : 'Back to home'}
      </Link>
    </div>
  )
}
