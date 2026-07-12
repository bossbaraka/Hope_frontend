import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import HopeBar from './HopeBar'
import { useApp } from '../context/AppContext'

export default function CampaignCard({ campaign, index = 0 }) {
  const { t, lang } = useApp()
  const percent = (campaign.raised / campaign.goal) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition-shadow hover:shadow-xl dark:bg-slate-900 dark:ring-slate-800"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={campaign.image}
          alt={campaign.name[lang]}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="absolute bottom-3 start-3 rounded-full bg-[--color-hope] px-3 py-1 text-xs font-700 text-white">
          {campaign.daysLeft} {t.campaigns.daysLeft}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-700 text-[--color-secondary] dark:text-white">{campaign.name[lang]}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{campaign.summary[lang]}</p>

        <div className="mt-4">
          <HopeBar percent={percent} />
          <div className="mt-2 flex items-baseline justify-between text-sm">
            <span className="font-700 text-[--color-primary]">${campaign.raised.toLocaleString()}</span>
            <span className="text-slate-400">
              {t.campaigns.goal} ${campaign.goal.toLocaleString()}
            </span>
          </div>
          <div className="mt-1 text-xs text-slate-400">
            {campaign.donors.toLocaleString()} {t.campaigns.donors}
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <Link
            to={`/donate?campaign=${campaign.slug}`}
            className="flex-1 rounded-full bg-[--color-primary] py-2 text-center text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            {t.campaigns.donateBtn}
          </Link>
          <Link
            to={`/campaigns/${campaign.slug}`}
            className="flex-1 rounded-full border border-slate-200 py-2 text-center text-sm font-semibold text-[--color-secondary] transition-colors hover:border-[--color-primary] hover:text-[--color-primary] dark:border-slate-700 dark:text-slate-300"
          >
            {t.campaigns.details}
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
