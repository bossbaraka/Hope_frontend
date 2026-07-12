import { useState } from 'react'
import { HiOutlineChevronDown } from 'react-icons/hi'
import { useApp } from '../context/AppContext'

export default function FaqAccordion() {
  const { t } = useApp()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 dark:divide-slate-800">
      {t.faq.items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div key={i} className="py-4">
            <button
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 text-start"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base font-600 text-[--color-secondary] dark:text-white">{item.q}</span>
              <HiOutlineChevronDown
                className={`h-5 w-5 flex-shrink-0 text-[--color-primary] transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ${
                isOpen ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <p className="overflow-hidden text-sm leading-relaxed text-slate-500 dark:text-slate-400">{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
