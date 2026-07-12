import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { HiOutlineLockClosed, HiOutlineCreditCard } from 'react-icons/hi'
import { FaApplePay, FaGooglePay, FaCcVisa, FaCcMastercard } from 'react-icons/fa'
import { useApp } from '../context/AppContext'
import AmountPicker from '../components/AmountPicker'
import { campaigns, getCampaignBySlug } from '../data/campaigns'

export default function Donate() {
  const { t, lang } = useApp()
  const [params] = useSearchParams()
  const preselected = getCampaignBySlug(params.get('campaign'))

  const [frequency, setFrequency] = useState('once')
  const [amount, setAmount] = useState(50)
  const [custom, setCustom] = useState('')
  const [campaignId, setCampaignId] = useState(preselected?.slug || campaigns[0].slug)
  const [submitted, setSubmitted] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm()

  const finalAmount = custom ? Number(custom) : amount

  const onSubmit = () => {
    // In production this calls the backend to create a Stripe
    // Checkout Session / PaymentIntent, then redirects to Stripe.
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-5 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[--color-success]/10 text-[--color-success]">
          <HiOutlineLockClosed className="h-8 w-8" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-800 text-[--color-secondary] dark:text-white">
          {lang === 'ar' ? 'شكراً لك على تبرعك!' : 'Thank you for your donation!'}
        </h1>
        <p className="mt-3 text-slate-500 dark:text-slate-400">
          {lang === 'ar'
            ? `تم استلام تبرعك بقيمة $${finalAmount}. سيصلك إيصال إلكتروني على بريدك الإلكتروني.`
            : `Your $${finalAmount} donation has been received. A receipt has been sent to your email.`}
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-16 md:px-8">
      <div className="text-center">
        <h1 className="font-display text-3xl font-800 text-[--color-secondary] dark:text-white">{t.donate.title}</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">{t.donate.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-8 dark:border-slate-800 dark:bg-slate-900">
        {/* Campaign selector */}
        <div>
          <label className="mb-2 block text-sm font-700 text-[--color-secondary] dark:text-slate-200">
            {lang === 'ar' ? 'اختر الحملة' : 'Choose a campaign'}
          </label>
          <select
            value={campaignId}
            onChange={(e) => setCampaignId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-transparent px-4 py-3 text-sm outline-none focus:border-[--color-primary] dark:border-slate-700 dark:text-white"
          >
            {campaigns.map((c) => (
              <option key={c.slug} value={c.slug} className="dark:bg-slate-900">
                {c.name[lang]}
              </option>
            ))}
          </select>
        </div>

        {/* Frequency */}
        <div className="flex rounded-full border border-slate-200 p-1 dark:border-slate-700">
          {['once', 'monthly'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFrequency(f)}
              className={`flex-1 rounded-full py-2.5 text-sm font-700 transition-colors ${
                frequency === f ? 'bg-[--color-primary] text-white' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {f === 'once' ? t.donate.once : t.donate.monthly}
            </button>
          ))}
        </div>

        {/* Amount */}
        <AmountPicker amount={amount} setAmount={setAmount} custom={custom} setCustom={setCustom} />

        {/* Honor of */}
        <div>
          <label className="mb-2 block text-sm font-700 text-[--color-secondary] dark:text-slate-200">{t.donate.inHonorOf}</label>
          <input
            {...register('honor')}
            placeholder={t.donate.namePlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-transparent px-4 py-3 text-sm outline-none focus:border-[--color-primary] dark:border-slate-700 dark:text-white"
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-700 text-[--color-secondary] dark:text-slate-200">{t.donate.email}</label>
          <input
            type="email"
            {...register('email', { required: true })}
            placeholder="you@example.com"
            className={`w-full rounded-xl border bg-transparent px-4 py-3 text-sm outline-none dark:text-white ${
              errors.email ? 'border-[--color-danger]' : 'border-slate-200 focus:border-[--color-primary] dark:border-slate-700'
            }`}
          />
        </div>

        {/* Payment methods */}
        <div>
          <label className="mb-2 block text-sm font-700 text-[--color-secondary] dark:text-slate-200">{t.donate.cardDetails}</label>
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <div className="mb-3 flex items-center gap-3 text-2xl text-slate-400">
              <FaCcVisa /> <FaCcMastercard /> <FaApplePay className="text-3xl" /> <FaGooglePay className="text-3xl" />
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-3 text-sm text-slate-400 dark:bg-slate-800">
              <HiOutlineCreditCard className="h-5 w-5" />
              {lang === 'ar' ? 'حقول بطاقة Stripe الآمنة تظهر هنا عند الاتصال بالخادم' : 'Secure Stripe card fields render here once connected'}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[--color-primary] py-4 text-sm font-800 text-white shadow-lg shadow-blue-500/25 transition-transform hover:-translate-y-0.5"
        >
          {t.donate.submit} — ${finalAmount || 0}
        </button>
        <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
          <HiOutlineLockClosed className="h-3.5 w-3.5" />
          {t.donate.secure}
        </p>
      </form>
    </div>
  )
}
