import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  Search,
  CalendarDays,
  ChevronDown,
  SlidersHorizontal,
} from 'lucide-react'

import type {
  ActivityFilters as Filters,
  Segment,
  VisitStatus,
} from '../types'

import { formatVisitDate } from '../utils/format'

interface ActivityFiltersProps {
  onApply: (filters: Filters) => void
}

export default function ActivityFilters({
  onApply,
}: ActivityFiltersProps) {
  const [draft, setDraft] = useState<Filters>({})
  const [showDates, setShowDates] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    if (
      draft.from &&
      draft.to &&
      draft.from > draft.to
    ) {
      setError('Tanggal akhir tidak boleh sebelum tanggal awal.')
      setShowDates(true)
      return
    }

    setError(null)
    setShowDates(false)

    onApply({
      ...draft,
      search: draft.search?.trim() || undefined,
    })
  }

  function handleReset() {
    setDraft({})
    setError(null)
    setShowDates(false)
    onApply({})
  }

  const dateLabel = draft.from && draft.to
    ? `${formatVisitDate(draft.from)} – ${formatVisitDate(draft.to)}`
    : draft.from
      ? `Dari ${formatVisitDate(draft.from)}`
      : draft.to
        ? `Sampai ${formatVisitDate(draft.to)}`
        : 'Rentang tanggal'

  return (
    <form onSubmit={handleSubmit}>

      <div className="flex flex-wrap items-center gap-2.5">

        {/* Pencarian */}
        <div className="relative w-full sm:flex-1 sm:min-w-56">

          <label htmlFor="activity-search" className="sr-only">
            Cari nama entitas
          </label>

          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            id="activity-search"
            type="search"
            placeholder="Cari nama entitas..."
            value={draft.search ?? ''}
            onChange={(event) =>
              setDraft({
                ...draft,
                search: event.target.value,
              })
            }
            className="vf-input pl-9"
          />

        </div>

        {/* Segmen */}
        <div className="min-w-32 flex-1 sm:flex-none">

          <label htmlFor="filter-segment" className="sr-only">
            Segmen
          </label>

          <select
            id="filter-segment"
            value={draft.segment ?? ''}
            onChange={(event) =>
              setDraft({
                ...draft,
                segment:
                  (event.target.value as Segment) || undefined,
              })
            }
            className="vf-input"
          >
            <option value="">Semua segmen</option>
            <option value="B2B">B2B</option>
            <option value="B2G">B2G</option>
          </select>

        </div>

        {/* Status */}
        <div className="min-w-36 flex-1 sm:flex-none">

          <label htmlFor="filter-status" className="sr-only">
            Status kunjungan
          </label>

          <select
            id="filter-status"
            value={draft.status ?? ''}
            onChange={(event) =>
              setDraft({
                ...draft,
                status:
                  (event.target.value as VisitStatus) || undefined,
              })
            }
            className="vf-input"
          >
            <option value="">Semua status</option>
            <option value="VISITED">Sudah dikunjungi</option>
            <option value="NOT_VISITED">Belum dikunjungi</option>
          </select>

        </div>

        {/* Kontrol rentang tanggal */}
        <button
          type="button"
          aria-expanded={showDates}
          aria-controls="activity-date-range"
          onClick={() => setShowDates((value) => !value)}
          className={`vf-button max-w-full ${
            draft.from || draft.to
              ? 'border-blue-200 text-brand'
              : ''
          }`}
        >
          <CalendarDays size={15} className="shrink-0" />

          <span className="truncate">
            {dateLabel}
          </span>

          <ChevronDown
            size={14}
            className={`shrink-0 transition-transform ${
              showDates ? 'rotate-180' : ''
            }`}
          />
        </button>

        <button
          type="submit"
          className="vf-button"
        >
          <SlidersHorizontal size={15} />
          Terapkan
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="rounded px-2 py-2 text-xs font-medium text-muted hover:text-ink"
        >
          Atur ulang
        </button>

      </div>

      {/* Panel tanggal */}
      <div
        id="activity-date-range"
        hidden={!showDates}
        className="mt-4 rounded-md border border-line bg-canvas p-4"
      >

        <p className="mb-4 text-sm font-medium">
          Rentang tanggal kunjungan
        </p>

        <div className="grid gap-4 sm:grid-cols-2">

          <div>
            <label htmlFor="filter-from" className="vf-label">
              Tanggal awal
            </label>

            <input
              id="filter-from"
              type="date"
              value={draft.from ?? ''}
              onChange={(event) => {
                setDraft({
                  ...draft,
                  from: event.target.value || undefined,
                })
                setError(null)
              }}
              className="vf-input"
            />
          </div>

          <div>
            <label htmlFor="filter-to" className="vf-label">
              Tanggal akhir
            </label>

            <input
              id="filter-to"
              type="date"
              value={draft.to ?? ''}
              onChange={(event) => {
                setDraft({
                  ...draft,
                  to: event.target.value || undefined,
                })
                setError(null)
              }}
              className="vf-input"
            />
          </div>

        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted">
          Tanggal awal dan akhir termasuk dalam hasil pencarian.
          Tekan Terapkan untuk menyimpan pilihan filter.
        </p>

      </div>

      {error && (
        <p role="alert" className="mt-3 text-xs text-negative">
          {error}
        </p>
      )}

    </form>
  )
}