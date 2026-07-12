import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineCurrencyDollar, HiOutlineUserGroup, HiOutlineGlobeAlt, HiOutlineHeart, HiArrowLeft, HiArrowRight } from 'react-icons/hi'
import { useApp } from '../context/AppContext'
import CountUp from '../components/CountUp'
import CampaignCard from '../components/CampaignCard'
import FaqAccordion from '../components/FaqAccordion'
import { campaigns } from '../data/campaigns'

export default function Home() {
  const { t, lang } = useApp()
  const Arrow = lang === 'ar' ? HiArrowLeft : HiArrowRight

  const stats = [
    { icon: HiOutlineCurrencyDollar, value: 1284650, prefix: '$', label: t.hero.liveLabel },
    { icon: HiOutlineHeart, value: 41200, label: t.hero.childrenLabel },
    { icon: HiOutlineUserGroup, value: 15662, label: t.hero.donorsLabel },
    { icon: HiOutlineGlobeAlt, value: 34, label: t.hero.countriesLabel },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[--color-primary-light] to-white dark:from-slate-900 dark:to-[#0B1220]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-700 text-[--color-primary] shadow-sm ring-1 ring-[--color-primary]/10 dark:bg-slate-800/80">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[--color-danger]" />
              {t.hero.eyebrow}
            </span>
            <h1 className="mt-5 font-display text-4xl font-800 leading-tight text-[--color-secondary] md:text-5xl lg:text-6xl dark:text-white">
              {t.hero.title}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 md:text-lg dark:text-slate-300">
              {t.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 rounded-full bg-[--color-primary] px-7 py-3.5 text-sm font-700 text-white shadow-lg shadow-blue-600/25 transition-transform hover:-translate-y-0.5"
              >
                {t.hero.ctaPrimary}
                <Arrow className="h-4 w-4" />
              </Link>
              <Link
                to="/campaigns"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-7 py-3.5 text-sm font-700 text-[--color-secondary] transition-colors hover:border-[--color-primary] hover:text-[--color-primary] dark:border-slate-600 dark:text-slate-200"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1200&auto=format&fit=crop"
                alt=""
                className="h-[420px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[--color-primary]/40 via-transparent to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, x: lang === 'ar' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 start-6 w-56 rounded-2xl glass p-4 shadow-xl"
            >
              <p className="text-xs font-600 text-slate-500 dark:text-slate-300">{t.hero.liveLabel}</p>
              <p className="mt-1 font-display text-2xl font-800 text-[--color-primary]">
                <CountUp value={1284650} prefix="$" />
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-100 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 md:grid-cols-4 md:px-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center"
            >
              <s.icon className="mx-auto h-7 w-7 text-[--color-primary]" />
              <p className="mt-2 font-display text-2xl font-800 text-[--color-secondary] md:text-3xl dark:text-white">
                <CountUp value={s.value} prefix={s.prefix || ''} />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 md:text-sm dark:text-slate-400">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Campaigns preview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-800 text-[--color-secondary] dark:text-white">{t.campaigns.title}</h2>
              <p className="mt-2 max-w-xl text-slate-500 dark:text-slate-400">{t.campaigns.subtitle}</p>
            </div>
            <Link
              to="/campaigns"
              className="inline-flex items-center gap-1.5 text-sm font-700 text-[--color-primary] hover:underline"
            >
              {t.campaigns.viewAll}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {campaigns.map((c, i) => (
              <CampaignCard key={c.id} campaign={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Transparency banner */}
      <section className="bg-[--color-secondary] py-14">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <p className="font-display text-xl font-700 text-white md:text-2xl">{t.stats.transparency}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="mb-10 text-center font-display text-3xl font-800 text-[--color-secondary] dark:text-white">
            {t.faq.title}
          </h2>
          <FaqAccordion />
        </div>
      </section>
    </div>
  )
}
