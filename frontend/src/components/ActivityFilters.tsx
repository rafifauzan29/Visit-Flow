import { useState } from 'react'
import type { FormEvent } from 'react'
import { CalendarDays, ChevronDown, Search, SlidersHorizontal } from 'lucide-react'

import type { ActivityFilters as Filters, Segment, VisitStatus } from '../types'
import { formatVisitDate } from '../utils/format'

export default function ActivityFilters({ onApply }: { onApply: (filters: Filters) => void }) {
  const [draft, setDraft] = useState<Filters>({})
  const [showDates, setShowDates] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (draft.from && draft.to && draft.from > draft.to) {
      setError('Tanggal akhir tidak boleh sebelum tanggal awal.')
      setShowDates(true)
      return
    }

    setError(null)
    setShowDates(false)
    onApply({ ...draft, search: draft.search?.trim() || undefined })
  }

  function handleReset() {
    setDraft({})
    setError(null)
    setShowDates(false)
    onApply({})
  }

  let dateLabel = 'Rentang tanggal'

  if (draft.from && draft.to) {
    dateLabel = `${formatVisitDate(draft.from)} – ${formatVisitDate(draft.to)}`
  } else if (draft.from) {
    dateLabel = `Dari ${formatVisitDate(draft.from)}`
  } else if (draft.to) {
    dateLabel = `Sampai ${formatVisitDate(draft.to)}`
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Filter kunjungan">
      <div className="activity-toolbar">
        <div className="activity-search">
          <label htmlFor="activity-search" className="sr-only">Cari nama entitas</label>
          <Search size={17} aria-hidden="true" />
          <input
            id="activity-search"
            type="search"
            placeholder="Cari nama entitas..."
            value={draft.search ?? ''}
            onChange={(event) => setDraft({ ...draft, search: event.target.value })}
            className="vf-input"
          />
        </div>

        <div className="activity-filter-select">
          <label htmlFor="filter-segment" className="sr-only">Segmen</label>
          <select
            id="filter-segment"
            value={draft.segment ?? ''}
            onChange={(event) => setDraft({ ...draft, segment: (event.target.value as Segment) || undefined })}
            className="vf-input"
          >
            <option value="">Segmen</option>
            <option value="B2B">B2B</option>
            <option value="B2G">B2G</option>
          </select>
        </div>

        <div className="activity-filter-select">
          <label htmlFor="filter-status" className="sr-only">Status kunjungan</label>
          <select
            id="filter-status"
            value={draft.status ?? ''}
            onChange={(event) => setDraft({ ...draft, status: (event.target.value as VisitStatus) || undefined })}
            className="vf-input"
          >
            <option value="">Semua status</option>
            <option value="VISITED">Sudah dikunjungi</option>
            <option value="NOT_VISITED">Belum dikunjungi</option>
          </select>
        </div>

        <button
          type="button"
          aria-expanded={showDates}
          aria-controls="activity-date-range"
          onClick={() => setShowDates((value) => !value)}
          className={`vf-button activity-date-toggle ${draft.from || draft.to ? 'activity-date-selected' : ''}`}
        >
          <CalendarDays size={16} aria-hidden="true" />
          <span>{dateLabel}</span>
          <ChevronDown size={15} className={showDates ? 'rotate-180' : ''} aria-hidden="true" />
        </button>

        <div className="activity-filter-actions">
          <button type="submit" className="vf-button vf-button-tinted">
            <SlidersHorizontal size={15} aria-hidden="true" /> Terapkan
          </button>
          <button type="button" className="vf-button vf-button-plain" onClick={handleReset}>
            Atur ulang
          </button>
        </div>
      </div>

      <div id="activity-date-range" hidden={!showDates} className="activity-date-panel">
        <div>
          <label htmlFor="filter-from" className="vf-label">Tanggal awal</label>
          <input
            id="filter-from"
            type="date"
            value={draft.from ?? ''}
            onChange={(event) => {
              setDraft({ ...draft, from: event.target.value || undefined })
              setError(null)
            }}
            className="vf-input"
          />
        </div>
        <div>
          <label htmlFor="filter-to" className="vf-label">Tanggal akhir</label>
          <input
            id="filter-to"
            type="date"
            value={draft.to ?? ''}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'activity-date-error' : undefined}
            onChange={(event) => {
              setDraft({ ...draft, to: event.target.value || undefined })
              setError(null)
            }}
            className="vf-input"
          />
        </div>
        {error && <p id="activity-date-error" role="alert">{error}</p>}
      </div>
    </form>
  )
}
