import { useState } from 'react'
import type { FormEvent } from 'react'

import { Search, ListFilter } from 'lucide-react'

import type {
  ActivityFilters as Filters,
  Segment,
  VisitStatus,
} from '../types'

interface ActivityFiltersProps {
  onApply: (filters: Filters) => void
}

export default function ActivityFilters({
  onApply,
}: ActivityFiltersProps) {
  const [draft, setDraft] = useState<Filters>({})
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      draft.from &&
      draft.to &&
      draft.from > draft.to
    ) {
      setError('Tanggal akhir tidak boleh sebelum tanggal awal.')
      return
    }

    setError(null)

    onApply({
      ...draft,
      search: draft.search?.trim() || undefined,
    })
  }

  function handleReset() {
    setDraft({})
    setError(null)
    onApply({})
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">

      <div className="flex flex-wrap items-end gap-3">

        <div className="min-w-52 flex-1">
          <label htmlFor="activity-search" className="vf-label">
            Pencarian
          </label>

          <div className="relative">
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
        </div>

        <div className="w-full sm:w-36">
          <label htmlFor="filter-segment" className="vf-label">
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

        <div className="w-full sm:w-36">
          <label htmlFor="filter-status" className="vf-label">
            Status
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

        <div className="w-full sm:w-40">
          <label htmlFor="filter-from" className="vf-label">
            Dari tanggal
          </label>

          <input
            id="filter-from"
            type="date"
            value={draft.from ?? ''}
            onChange={(event) =>
              setDraft({
                ...draft,
                from: event.target.value || undefined,
              })
            }
            className="vf-input"
          />
        </div>

        <div className="w-full sm:w-40">
          <label htmlFor="filter-to" className="vf-label">
            Sampai tanggal
          </label>

          <input
            id="filter-to"
            type="date"
            value={draft.to ?? ''}
            onChange={(event) =>
              setDraft({
                ...draft,
                to: event.target.value || undefined,
              })
            }
            className="vf-input"
          />
        </div>

        <button type="submit" className="vf-button">
          <ListFilter size={15} />
          Terapkan
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="min-h-9 px-2 text-sm font-medium text-muted hover:text-ink"
        >
          Atur ulang
        </button>

      </div>

      {error && (
        <p role="alert" className="text-sm text-negative">
          {error}
        </p>
      )}

    </form>
  )
}