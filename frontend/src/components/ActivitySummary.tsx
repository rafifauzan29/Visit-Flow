import { CalendarDays, CircleCheck, Clock3 } from 'lucide-react'
import type { ActivitySummary as Summary } from '../types'

interface ActivitySummaryProps {
  summary: Summary | null
  isLoading: boolean
  hasFilters: boolean
}

export default function ActivitySummary({ summary, isLoading, hasFilters }: ActivitySummaryProps) {
  const completion = summary?.total ? Math.round((summary.visited / summary.total) * 100) : 0
  const items = [
    { label: 'Total kunjungan', value: summary?.total, icon: CalendarDays, tone: 'blue' },
    { label: 'Sudah dikunjungi', value: summary?.visited, icon: CircleCheck, tone: 'green' },
    { label: 'Belum dikunjungi', value: summary?.not_visited, icon: Clock3, tone: 'amber' },
  ]

  return (
    <section className="summary-section" aria-labelledby="summary-title" aria-busy={isLoading}>
      <div className="summary-heading">
        <h2 id="summary-title">Ringkasan kunjungan</h2>
        {hasFilters && <p>Sesuai filter aktif</p>}
      </div>
      <div className="summary-grid">
        {items.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="summary-card">
            <span className={`vf-tile vf-tile-${tone}`} aria-hidden="true"><Icon size={19} /></span>
            <div className="summary-card-data">
              <p>{label}</p>
              <strong>{value?.toLocaleString('id-ID') ?? '—'}</strong>
            </div>
          </div>
        ))}

        <div className="summary-card summary-progress-card">
          <div className="summary-progress-heading">
            <p>Tingkat penyelesaian</p>
            <strong>{summary?.total ? `${completion}%` : '—'}</strong>
          </div>
          <progress
            className="summary-progress"
            aria-label="Persentase kunjungan selesai"
            max={100}
            value={completion}
          />
        </div>
      </div>
    </section>
  )
}
