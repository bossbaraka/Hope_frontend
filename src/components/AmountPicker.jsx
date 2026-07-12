const PRESETS = [5, 10, 20, 50, 100, 250, 500]

export default function AmountPicker({ amount, setAmount, custom, setCustom }) {
  return (
    <div>
      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-7">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => {
              setAmount(p)
              setCustom('')
            }}
            className={`rounded-xl border py-3 text-sm font-700 transition-colors ${
              amount === p && !custom
                ? 'border-[--color-primary] bg-[--color-primary] text-white shadow-md shadow-blue-500/25'
                : 'border-slate-200 text-[--color-secondary] hover:border-[--color-primary] dark:border-slate-700 dark:text-slate-200'
            }`}
          >
            ${p}
          </button>
        ))}
      </div>
      <div className="mt-3">
        <input
          type="number"
          min="1"
          value={custom}
          onChange={(e) => {
            setCustom(e.target.value)
            setAmount(null)
          }}
          placeholder="$ Other amount"
          className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors ${
            custom ? 'border-[--color-primary]' : 'border-slate-200 dark:border-slate-700'
          } bg-transparent dark:text-white`}
        />
      </div>
    </div>
  )
}
