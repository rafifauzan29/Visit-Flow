import type { ActivitySummary as Summary } from '../types'

interface ActivitySummaryProps {
  summary: Summary
}

export default function ActivitySummary({
  summary,
}: ActivitySummaryProps) {
  const items = [
    {
      label: 'Total kunjungan',
      value: summary.total,
      dot: null,
    },
    {
      label: 'Sudah dikunjungi',
      value: summary.visited,
      dot: 'bg-positive',
    },
    {
      label: 'Belum dikunjungi',
      value: summary.not_visited,
      dot: 'bg-pending',
    },
  ]

  return (
    <section
      aria-label="Ringkasan kunjungan"
      className="grid grid-cols-1 divide-y divide-line rounded-lg border border-line bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0"
    >
      {items.map((item) => (
        <div key={item.label} className="px-5 py-5 sm:px-6">

          <div className="flex items-center gap-2 text-sm text-muted">
            {item.dot && (
              <span
                aria-hidden="true"
                className={`size-2 rounded-full ${item.dot}`}
              />
            )}

            {item.label}
          </div>

          <p className="mt-3 text-[32px] font-semibold leading-none tracking-tight tabular-nums">
            {item.value}
          </p>

        </div>
      ))}
    </section>
  )
}