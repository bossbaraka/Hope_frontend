import { useParams, Link, Navigate } from 'react-router-dom'
import { HiOutlineCheckCircle } from 'react-icons/hi'
import { useApp } from '../context/AppContext'
import HopeBar from '../components/HopeBar'
import { getCampaignBySlug } from '../data/campaigns'

export default function CampaignDetails() {
  const { slug } = useParams()
  const { t, lang } = useApp()
  const campaign = getCampaignBySlug(slug)

  if (!campaign) return <Navigate to="/campaigns" replace />

  const percent = (campaign.raised / campaign.goal) * 100

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
      <div className="overflow-hidden rounded-3xl">
        <img src={campaign.image} alt={campaign.name[lang]} className="h-72 w-full object-cover md:h-96" />
      </div>

      <div className="mt-8 grid gap-10 md:grid-cols-3">
        <div className="md:col-span-2">
          <h1 className="font-display text-3xl font-800 text-[--color-secondary] md:text-4xl dark:text-white">
            {campaign.name[lang]}
          </h1>
          <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">{campaign.description[lang]}</p>

          <h2 className="mt-8 font-display text-xl font-700 text-[--color-secondary] dark:text-white">
            {lang === 'ar' ? 'آخر التحديثات' : 'Latest Updates'}
          </h2>
          <ul className="mt-4 space-y-3">
            {campaign.updates.map((u, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[--color-success]" />
                {u[lang]}
              </li>
            ))}
          </ul>
        </div>

        <div className="h-fit rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <HopeBar percent={percent} />
          <div className="mt-3 flex items-baseline justify-between">
            <span className="font-display text-2xl font-800 text-[--color-primary]">${campaign.raised.toLocaleString()}</span>
            <span className="text-sm text-slate-400">/ ${campaign.goal.toLocaleString()}</span>
          </div>
          <div className="mt-2 flex justify-between text-xs text-slate-400">
            <span>{campaign.donors.toLocaleString()} {t.campaigns.donors}</span>
            <span>{campaign.daysLeft} {t.campaigns.daysLeft}</span>
          </div>

          <Link
            to={`/donate?campaign=${campaign.slug}`}
            className="mt-6 block rounded-full bg-[--color-primary] py-3 text-center text-sm font-700 text-white shadow-md transition-transform hover:-translate-y-0.5"
          >
            {t.campaigns.donateBtn}
          </Link>
        </div>
      </div>
    </div>
  )
}
