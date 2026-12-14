import type { ActivitySummary as Summary } from '../types'

interface ActivitySummaryProps {
  summary: Summary
}

export default function ActivitySummary({
  summary,
}: ActivitySummaryProps) {
  const completion = summary.total > 0
    ? Math.round((summary.visited / summary.total) * 100)
    : 0

  const items = [
    {
      label: 'Total kunjungan',
      value: summary.total,
      color: 'text-ink',
      dot: null,
    },
    {
      label: 'Sudah dikunjungi',
      value: summary.visited,
      color: 'text-positive',
      dot: 'bg-positive',
    },
    {
      label: 'Belum dikunjungi',
      value: summary.not_visited,
      color: 'text-pending',
      dot: 'bg-pending',
    },
  ]

  return (
    <section
      aria-label="Ringkasan hasil kunjungan"
      className="grid grid-cols-2 overflow-hidden rounded-lg border border-line bg-white lg:grid-cols-4"
    >

      {items.map((item, index) => (
        <div
          key={item.label}
          className={`min-w-0 border-line px-4 py-5 sm:px-6 ${
            index < 2 ? 'border-b lg:border-b-0' : ''
          } ${
            index === 0 || index === 2
              ? 'border-r'
              : 'lg:border-r'
          }`}
        >

          <div className="flex items-center gap-2">

            {item.dot && (
              <span
                aria-hidden="true"
                className={`size-2 shrink-0 rounded-full ${item.dot}`}
              />
            )}

            <p className="text-xs font-medium text-muted sm:text-sm">
              {item.label}
            </p>

          </div>

          <p
            className={`mt-3 text-[28px] font-semibold leading-none tracking-tight tabular-nums ${item.color}`}
          >
            {item.value}
          </p>

        </div>
      ))}

      <div className="min-w-0 px-4 py-5 sm:px-6">

        <p className="text-xs font-medium text-muted sm:text-sm">
          Tingkat penyelesaian
        </p>

        <p className="mt-3 text-[28px] font-semibold leading-none tracking-tight tabular-nums text-ink">
          {summary.total > 0 ? `${completion}%` : '—'}
        </p>

        <div
          role="progressbar"
          aria-label="Persentase kunjungan selesai"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completion}
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-100"
        >

          <div
            className="h-full rounded-full bg-positive transition-[width] duration-300"
            style={{ width: `${completion}%` }}
          />

        </div>

      </div>

    </section>
  )
}