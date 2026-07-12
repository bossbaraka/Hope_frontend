import { useApp } from '../context/AppContext'
import CampaignCard from '../components/CampaignCard'
import { campaigns } from '../data/campaigns'

export default function Campaigns() {
  const { t } = useApp()

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-800 text-[--color-secondary] dark:text-white">{t.campaigns.title}</h1>
        <p className="mt-3 text-slate-500 dark:text-slate-400">{t.campaigns.subtitle}</p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {campaigns.map((c, i) => (
          <CampaignCard key={c.id} campaign={c} index={i} />
        ))}
      </div>
    </div>
  )
}
