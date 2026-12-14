import { useCallback, useState } from 'react'
import { AlertCircle, ArrowRight, LoaderCircle, Plus, RefreshCw } from 'lucide-react'

import DashboardLayout from '../layouts/DashboardLayout'
import ActivitySummary from '../components/ActivitySummary'
import ActivityFilters from '../components/ActivityFilters'
import ActivityTable from '../components/ActivityTable'
import ActivitySkeleton from '../components/ActivitySkeleton'
import AddActivityModal from '../components/AddActivityModal'
import Modal from '../components/Modal'
import Toast from '../components/Toast'
import VisitStatusBadge from '../components/VisitStatusBadge'
import { useActivities } from '../hooks/useActivities'
import { activitiesApi } from '../api/activities'
import { getErrorMessage } from '../utils/error'
import type { Activity, ActivityFilters as Filters, VisitStatus } from '../types'
import './dashboard.css'

export default function DashboardPage() {
  const [filters, setFilters] = useState<Filters>({})
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null)
  const [updating, setUpdating] = useState(false)
  const [mutationError, setMutationError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const { activities, summary, isLoading, error, refresh } = useActivities(filters)
  const hasFilters = Object.values(filters).some(Boolean)
  const nextStatus: VisitStatus = selectedActivity?.status === 'VISITED' ? 'NOT_VISITED' : 'VISITED'

  const dismissNotice = useCallback(() => setNotice(null), [])

  function openAddModal() {
    setShowAddModal(true)
  }

  function handleChangeStatus(activity: Activity) {
    setSelectedActivity(activity)
    setMutationError(null)
  }

  async function confirmStatusChange() {
    if (!selectedActivity || updating) return

    setUpdating(true)
    setMutationError(null)

    try {
      await activitiesApi.update(selectedActivity.id, { status: nextStatus })
      setSelectedActivity(null)
      setNotice(nextStatus === 'VISITED' ? 'Kunjungan ditandai sudah dikunjungi.' : 'Kunjungan ditandai belum dikunjungi.')
      refresh()
    } catch (error) {
      setMutationError(getErrorMessage(error, 'Gagal memperbarui status kunjungan.'))
    } finally {
      setUpdating(false)
    }
  }

  function handleCreated() {
    setShowAddModal(false)
    setNotice(hasFilters
      ? 'Kunjungan berhasil ditambahkan. Filter masih aktif.'
      : 'Kunjungan berhasil ditambahkan.')
    refresh()
  }

  return (
    <DashboardLayout>
      <section id="ringkasan" tabIndex={-1} className="dashboard-hero" aria-labelledby="dashboard-title">
        <div>
          <h1 id="dashboard-title">Aktivitas kunjungan</h1>
          <p>Kelola jadwal dan pantau status kunjungan sales.</p>
        </div>
        <button type="button" className="vf-button dashboard-hero-button" onClick={openAddModal}>
          <Plus size={19} aria-hidden="true" /> Tambah kunjungan
        </button>
      </section>

      <ActivitySummary summary={summary} isLoading={isLoading} hasFilters={hasFilters} />

      <section id="daftar-kunjungan" tabIndex={-1} className="activity-panel" aria-labelledby="visit-list-title">
        <header className="activity-panel-header">
          <div className="activity-panel-heading">
            <h2 id="visit-list-title">Daftar kunjungan</h2>
            <p className="activity-count" aria-live="polite">
              {!isLoading && !error && `${activities.length.toLocaleString('id-ID')} kunjungan`}
            </p>
          </div>
          <ActivityFilters onApply={setFilters} />
        </header>

        {isLoading ? (
          <ActivitySkeleton />
        ) : error ? (
          <div role="alert" className="activity-state">
            <span className="vf-tile vf-tile-blue" aria-hidden="true"><AlertCircle size={22} /></span>
            <h3>Gagal memuat kunjungan</h3>
            <p>{error}</p>
            <div className="activity-state-actions">
              <button type="button" onClick={refresh} className="vf-button vf-button-primary">
                <RefreshCw size={15} aria-hidden="true" /> Coba lagi
              </button>
              <button type="button" onClick={() => window.location.reload()} className="vf-button">Muat ulang sesi</button>
            </div>
          </div>
        ) : (
          <ActivityTable
            activities={activities}
            hasFilters={hasFilters}
            onAdd={openAddModal}
            onChangeStatus={handleChangeStatus}
          />
        )}
      </section>

      {notice && <Toast key={notice} message={notice} onDismiss={dismissNotice} />}

      {showAddModal && (
        <AddActivityModal onClose={() => setShowAddModal(false)} onCreated={handleCreated} />
      )}

      {selectedActivity && (
        <Modal title="Ubah status kunjungan" busy={updating} onClose={() => setSelectedActivity(null)}>
          <div className="vf-dialog-body">
            {mutationError && (
              <div role="alert" className="vf-error">
                <AlertCircle size={17} aria-hidden="true" /> {mutationError}
              </div>
            )}

            <div className="visit-status-entity">
              <p>{selectedActivity.entity.name}</p>
              <span>{selectedActivity.segment} · {selectedActivity.entity.region}</span>
            </div>

            <div className="visit-status-change">
              <div>
                <p>Status saat ini</p>
                <VisitStatusBadge status={selectedActivity.status} />
              </div>
              <ArrowRight size={16} aria-hidden="true" />
              <div>
                <p>Status baru</p>
                <VisitStatusBadge status={nextStatus} />
              </div>
            </div>
          </div>

          <footer className="vf-dialog-actions">
            <button type="button" className="vf-button" disabled={updating} onClick={() => setSelectedActivity(null)}>
              Batal
            </button>
            <button type="button" className="vf-button vf-button-primary" disabled={updating} onClick={confirmStatusChange}>
              {updating && <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />}
              {updating ? 'Memperbarui...' : 'Konfirmasi perubahan'}
            </button>
          </footer>
        </Modal>
      )}
    </DashboardLayout>
  )
}
