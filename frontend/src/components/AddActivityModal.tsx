import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import { LoaderCircle } from 'lucide-react'

import Modal from './Modal'

import { entitiesApi } from '../api/entities'
import { activitiesApi } from '../api/activities'
import { getErrorMessage } from '../utils/error'

import type {
  Segment,
  EntityListResponse,
} from '../types'

interface AddActivityModalProps {
  onClose: () => void
  onCreated: () => void
}

interface EntityResult {
  key: string
  data: EntityListResponse | null
  error: string | null
}

export default function AddActivityModal({
  onClose,
  onCreated,
}: AddActivityModalProps) {
  const [segment, setSegment] = useState<Segment | ''>('')
  const [search, setSearch] = useState('')
  const [entityId, setEntityId] = useState('')
  const [visitDate, setVisitDate] = useState('')
  const [salesName, setSalesName] = useState('')

  const [revision, setRevision] = useState(0)

  const [result, setResult] =
    useState<EntityResult | null>(null)

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const key = JSON.stringify([
    segment,
    search,
    revision,
  ])

  useEffect(() => {
    if (!segment) return

    const controller = new AbortController()

    async function fetchEntities() {
      try {
        const data = await entitiesApi.list(
          {
            segment: segment || undefined,
            search: search.trim() || undefined,
          },
          controller.signal,
        )

        if (!controller.signal.aborted) {
          setResult({
            key,
            data,
            error: null,
          })
        }
      } catch (error) {
        if (controller.signal.aborted) return

        setResult({
          key,
          data: null,
          error: getErrorMessage(error),
        })
      }
    }

    const timer = window.setTimeout(() => {
      void fetchEntities()
    }, search ? 300 : 0)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [segment, search, key])

  const isLoading =
    Boolean(segment) && result?.key !== key

  const entities =
    segment && !isLoading
      ? result?.data?.data ?? []
      : []

  const source =
    segment && !isLoading
      ? result?.data?.source
      : null

  const entityError =
    segment && !isLoading
      ? result?.error
      : null

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    if (busy) return

    if (!segment || !entityId || !visitDate) {
      setError('Lengkapi seluruh kolom yang wajib diisi.')
      return
    }

    setBusy(true)
    setError(null)

    try {
      await activitiesApi.create({
        segment,
        entityId: Number(entityId),
        visitDate,
        salesName: salesName.trim() || undefined,
      })

      onCreated()
    } catch (error) {
      setError(
        getErrorMessage(error, 'Gagal menambahkan kunjungan.'),
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      title="Tambah kunjungan"
      description="Lengkapi informasi rencana kunjungan sales."
      busy={busy}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit}>

        <div className="space-y-5 px-6 py-5">

          {error && (
            <p
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-negative"
            >
              {error}
            </p>
          )}

          <div>
            <label htmlFor="new-segment" className="vf-label">
              Segmen *
            </label>

            <select
              id="new-segment"
              required
              disabled={busy}
              value={segment}
              onChange={(event) => {
                setSegment(event.target.value as Segment | '')
                setEntityId('')
                setSearch('')
              }}
              className="vf-input"
            >
              <option value="">Pilih segmen</option>
              <option value="B2B">B2B — Bisnis</option>
              <option value="B2G">B2G — Pemerintah</option>
            </select>
          </div>

          <div>
            <label htmlFor="entity-search" className="vf-label">
              Cari entitas
            </label>

            <input
              id="entity-search"
              type="search"
              placeholder="Cari berdasarkan nama entitas..."
              disabled={!segment || busy}
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setEntityId('')
              }}
              className="vf-input"
            />

            <label
              htmlFor="new-entity"
              className="vf-label mt-3"
            >
              Entitas *
            </label>

            <select
              id="new-entity"
              required
              disabled={!segment || isLoading || busy}
              value={entityId}
              onChange={(event) =>
                setEntityId(event.target.value)
              }
              className="vf-input"
            >
              <option value="">
                {!segment
                  ? 'Pilih segmen terlebih dahulu'
                  : isLoading
                    ? 'Memuat entitas...'
                    : entities.length === 0
                      ? 'Entitas tidak ditemukan'
                      : 'Pilih entitas'}
              </option>

              {entities.map((entity) => (
                <option key={entity.id} value={entity.id}>
                  {entity.name} — {entity.type}, {entity.region}
                </option>
              ))}
            </select>

            {isLoading && (
              <p role="status" className="mt-2 text-xs text-muted">
                Mencari entitas...
              </p>
            )}

            {source === 'history' && (
              <p className="mt-2 text-xs text-muted">
                Menampilkan entitas dari riwayat kunjungan sebelumnya.
              </p>
            )}

            {entityError && (
              <div role="alert" className="mt-2 text-xs text-negative">
                {entityError}

                <button
                  type="button"
                  onClick={() =>
                    setRevision((value) => value + 1)
                  }
                  className="ml-2 font-medium underline"
                >
                  Coba lagi
                </button>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="new-date" className="vf-label">
              Tanggal kunjungan *
            </label>

            <input
              id="new-date"
              type="date"
              required
              disabled={busy}
              value={visitDate}
              onChange={(event) =>
                setVisitDate(event.target.value)
              }
              className="vf-input"
            />
          </div>

          <div>
            <label htmlFor="new-sales" className="vf-label">
              Nama sales
            </label>

            <input
              id="new-sales"
              type="text"
              maxLength={255}
              disabled={busy}
              placeholder="Kosongkan untuk menggunakan nama akun Anda"
              value={salesName}
              onChange={(event) =>
                setSalesName(event.target.value)
              }
              className="vf-input"
            />
          </div>

          <p className="text-xs text-muted">
            Kunjungan baru otomatis berstatus belum dikunjungi.
          </p>

        </div>

        <footer className="flex justify-end gap-2 border-t border-line bg-zinc-50/60 px-6 py-4">

          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            className="vf-button"
          >
            Batal
          </button>

          <button
            type="submit"
            disabled={
              busy ||
              isLoading ||
              !segment ||
              !entityId ||
              !visitDate
            }
            className="vf-button vf-button-primary"
          >
            {busy && (
              <LoaderCircle
                size={15}
                className="animate-spin"
              />
            )}

            {busy ? 'Menyimpan...' : 'Simpan kunjungan'}
          </button>

        </footer>

      </form>
    </Modal>
  )
}