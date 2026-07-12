export default function HopeBar({ percent }) {
  const clamped = Math.min(Math.max(percent, 2), 100)
  return (
    <div className="hope-bar-track" role="progressbar" aria-valuenow={Math.round(percent)} aria-valuemin={0} aria-valuemax={100}>
      <div className="hope-bar-fill" style={{ width: `${clamped}%` }} />
    </div>
  )
}
