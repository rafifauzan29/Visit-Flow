import { useCallback, useState } from 'react'

import {
  Plus,
  AlertCircle,
  LoaderCircle,
  RefreshCw,
} from 'lucide-react'

import DashboardLayout from '../layouts/DashboardLayout'

import ActivitySummary from '../components/ActivitySummary'
import ActivityFilters from '../components/ActivityFilters'
import ActivityTable from '../components/ActivityTable'
import ActivitySkeleton from '../components/ActivitySkeleton'
import AddActivityModal from '../components/AddActivityModal'
import Modal from '../components/Modal'
import Toast from '../components/Toast'

import { useActivities } from '../hooks/useActivities'
import { activitiesApi } from '../api/activities'
import { getErrorMessage } from '../utils/error'

import type {
  Activity,
  ActivityFilters as Filters,
  VisitStatus,
} from '../types'

export default function DashboardPage() {
  const [filters, setFilters] = useState<Filters>({})

  const [showAddModal, setShowAddModal] = useState(false)

  const [selectedActivity, setSelectedActivity] =
    useState<Activity | null>(null)

  const [updating, setUpdating] = useState(false)

  const [mutationError, setMutationError] =
    useState<string | null>(null)

  const [notice, setNotice] =
    useState<string | null>(null)

  const {
    activities,
    summary,
    isLoading,
    error,
    refresh,
  } = useActivities(filters)

  const hasFilters = Object.values(filters).some(Boolean)

  const nextStatus: VisitStatus =
    selectedActivity?.status === 'VISITED'
      ? 'NOT_VISITED'
      : 'VISITED'

  const dismissNotice = useCallback(() => {
    setNotice(null)
  }, [])

  function handleChangeStatus(activity: Activity) {
    setSelectedActivity(activity)
    setMutationError(null)
  }

  async function confirmStatusChange() {
    if (!selectedActivity || updating) return

    setUpdating(true)
    setMutationError(null)

    try {
      await activitiesApi.update(selectedActivity.id, {
        status: nextStatus,
      })

      setSelectedActivity(null)

      setNotice(
        nextStatus === 'VISITED'
          ? 'Status berhasil diubah menjadi sudah dikunjungi.'
          : 'Status berhasil diubah menjadi belum dikunjungi.',
      )

      refresh()
    } catch (error) {
      setMutationError(
        getErrorMessage(
          error,
          'Gagal memperbarui status kunjungan.',
        ),
      )
    } finally {
      setUpdating(false)
    }
  }

  function handleCreated() {
    setShowAddModal(false)

    setNotice(
      hasFilters
        ? 'Kunjungan berhasil ditambahkan. Filter saat ini tetap berlaku.'
        : 'Kunjungan berhasil ditambahkan.',
    )

    refresh()
  }

  return (
    <DashboardLayout>

      {/* Judul halaman */}
      <div className="mb-7">

        <nav
          aria-label="Lokasi halaman"
          className="mb-4 flex items-center gap-2 text-xs text-muted"
        >
          <span>Ruang kerja</span>

          <span
            aria-hidden="true"
            className="text-zinc-300"
          >
            /
          </span>

          <span
            aria-current="page"
            className="font-medium text-ink"
          >
            Kunjungan
          </span>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
              Aktivitas kunjungan
            </h1>

            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Kelola rencana dan pantau status kunjungan sales.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="vf-button vf-button-primary w-full sm:w-auto"
          >
            <Plus size={16} />
            Tambah kunjungan
          </button>

        </div>

      </div>

      {/* Notifikasi keberhasilan */}
      {notice && (
        <Toast
          key={notice}
          message={notice}
          type="success"
          onDismiss={dismissNotice}
        />
      )}

      {/* Filter kunjungan */}
      <section
        aria-label="Filter kunjungan"
        className="mb-6 rounded-lg border border-line bg-white p-4 sm:p-5"
      >
        <ActivityFilters onApply={setFilters} />
      </section>

      {/* Pemuatan data, kesalahan, dan konten utama */}
      {isLoading ? (

        <ActivitySkeleton />

      ) : error ? (

        <div
          role="alert"
          className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-line bg-white px-6 py-10 text-center"
        >

          <div className="flex size-11 items-center justify-center rounded-lg border border-line bg-zinc-50 text-muted">
            <AlertCircle
              size={22}
              strokeWidth={1.7}
            />
          </div>

          <h2 className="mt-4 text-sm font-semibold text-ink">
            Gagal memuat kunjungan
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            {error}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">

            <button
              type="button"
              onClick={refresh}
              className="vf-button"
            >
              <RefreshCw size={15} />
              Coba lagi
            </button>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="vf-button"
            >
              Muat ulang sesi
            </button>

          </div>

        </div>

      ) : (

        <div className="space-y-7">

          {/* Ringkasan kunjungan */}
          {summary && (
            <ActivitySummary summary={summary} />
          )}

          {/* Daftar kunjungan */}
          <section aria-label="Daftar kunjungan">

            <div className="mb-3 flex items-center justify-between gap-3">

              <div>
                <h2 className="text-base font-semibold text-ink">
                  {hasFilters
                    ? 'Hasil penyaringan'
                    : 'Semua kunjungan'}
                </h2>

                <p className="mt-1 text-xs text-muted">
                  {hasFilters
                    ? 'Menampilkan kunjungan sesuai filter yang diterapkan.'
                    : 'Daftar rencana dan riwayat kunjungan sales.'}
                </p>
              </div>

              <p
                aria-live="polite"
                className="shrink-0 text-xs tabular-nums text-muted"
              >
                {activities.length} hasil
              </p>

            </div>

            <ActivityTable
              activities={activities}
              hasFilters={hasFilters}
              onChangeStatus={handleChangeStatus}
            />

          </section>

        </div>

      )}

      {/* Dialog tambah kunjungan */}
      {showAddModal && (
        <AddActivityModal
          onClose={() => setShowAddModal(false)}
          onCreated={handleCreated}
        />
      )}

      {/* Dialog konfirmasi perubahan status */}
      {selectedActivity && (
        <Modal
          title="Ubah status kunjungan"
          description={`Perbarui status kunjungan untuk ${selectedActivity.entity.name}.`}
          busy={updating}
          onClose={() => setSelectedActivity(null)}
        >

          <div className="space-y-5 px-6 py-5">

            {mutationError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-negative"
              >
                <AlertCircle
                  size={17}
                  className="mt-0.5 shrink-0"
                />

                <p>{mutationError}</p>
              </div>
            )}

            {/* Informasi entitas */}
            <div>
              <p className="text-xs text-muted">
                Entitas
              </p>

              <p className="mt-1.5 text-sm font-semibold text-ink">
                {selectedActivity.entity.name}
              </p>

              <p className="mt-1 text-xs text-muted">
                {selectedActivity.segment}
                {' · '}
                {selectedActivity.entity.region}
              </p>
            </div>

            {/* Perbandingan status */}
            <div className="grid grid-cols-2 divide-x divide-line rounded-md border border-line bg-zinc-50/60">

              <div className="p-4">

                <p className="text-xs text-muted">
                  Status saat ini
                </p>

                <div className="mt-2.5 flex items-center gap-2">

                  <span
                    aria-hidden="true"
                    className={`size-2 shrink-0 rounded-full ${
                      selectedActivity.status === 'VISITED'
                        ? 'bg-positive'
                        : 'bg-pending'
                    }`}
                  />

                  <p
                    className={`text-sm font-medium ${
                      selectedActivity.status === 'VISITED'
                        ? 'text-positive'
                        : 'text-pending'
                    }`}
                  >
                    {selectedActivity.status === 'VISITED'
                      ? 'Sudah dikunjungi'
                      : 'Belum dikunjungi'}
                  </p>

                </div>

              </div>

              <div className="p-4">

                <p className="text-xs text-muted">
                  Status baru
                </p>

                <div className="mt-2.5 flex items-center gap-2">

                  <span
                    aria-hidden="true"
                    className={`size-2 shrink-0 rounded-full ${
                      nextStatus === 'VISITED'
                        ? 'bg-positive'
                        : 'bg-pending'
                    }`}
                  />

                  <p
                    className={`text-sm font-medium ${
                      nextStatus === 'VISITED'
                        ? 'text-positive'
                        : 'text-pending'
                    }`}
                  >
                    {nextStatus === 'VISITED'
                      ? 'Sudah dikunjungi'
                      : 'Belum dikunjungi'}
                  </p>

                </div>

              </div>

            </div>

            <p className="text-xs leading-relaxed text-muted">
              Status kunjungan dapat diubah kembali kapan saja.
            </p>

          </div>

          {/* Aksi dialog */}
          <footer className="flex flex-wrap justify-end gap-2 border-t border-line bg-zinc-50/60 px-6 py-4">

            <button
              type="button"
              disabled={updating}
              onClick={() => setSelectedActivity(null)}
              className="vf-button"
            >
              Batal
            </button>

            <button
              type="button"
              disabled={updating}
              onClick={confirmStatusChange}
              className="vf-button vf-button-primary"
            >

              {updating && (
                <LoaderCircle
                  size={15}
                  className="animate-spin"
                />
              )}

              {updating
                ? 'Memperbarui...'
                : 'Konfirmasi perubahan'}

            </button>

          </footer>

        </Modal>
      )}

    </DashboardLayout>
  )
}