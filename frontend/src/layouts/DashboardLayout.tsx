import { useState } from 'react'
import type { ReactNode } from 'react'
import { AlertCircle, CalendarDays, ChevronRight, LayoutDashboard, ListChecks, LoaderCircle, LogOut } from 'lucide-react'

import BrandMark from '../components/BrandMark'
import Modal from '../components/Modal'
import { useAuth } from '../hooks/useAuth'
import { getInitials } from '../utils/format'
import { getErrorMessage } from '../utils/error'

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth()
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function openLogoutModal() {
    setError(null)
    setShowLogoutModal(true)
  }

  async function handleLogout() {
    if (busy) return
    setBusy(true)
    setError(null)

    try {
      await logout()
    } catch (error) {
      setError(getErrorMessage(error, 'Gagal keluar dari akun.'))
    } finally {
      setBusy(false)
    }
  }

  const account = (
    <div className="dashboard-account">
      <span className="dashboard-avatar" aria-hidden="true">{getInitials(user?.name ?? 'Pengguna')}</span>
      <div className="min-w-0">
        <p className="dashboard-account-name">{user?.name}</p>
        <p className="dashboard-account-email">{user?.email}</p>
      </div>
    </div>
  )

  return (
    <div className="dashboard-shell">
      <a className="dashboard-skip" href="#konten">Lewati ke konten</a>
      <aside className="dashboard-sidebar">
        <BrandMark />
        <nav aria-label="Navigasi kunjungan" className="dashboard-nav">
          <a href="#ringkasan">
            <LayoutDashboard size={18} aria-hidden="true" /> Ringkasan
          </a>
          <a href="#daftar-kunjungan">
            <ListChecks size={19} aria-hidden="true" /> Daftar kunjungan
          </a>
        </nav>

        <div className="dashboard-sidebar-footer">
          {account}
          <button type="button" className="dashboard-logout" onClick={openLogoutModal}>
            <LogOut size={17} aria-hidden="true" /> Keluar dari akun
          </button>
        </div>
      </aside>

      <div className="dashboard-workspace">
        <header className="dashboard-topbar">
          <div className="dashboard-topbar-inner">
            <div className="dashboard-mobile-brand"><BrandMark /></div>
            <div className="dashboard-breadcrumb">
              <span>Ruang kerja</span>
              <ChevronRight size={14} aria-hidden="true" />
              <strong>Kunjungan</strong>
            </div>
            <span className="dashboard-date">
              <CalendarDays size={17} aria-hidden="true" />
              {dateFormatter.format(new Date())}
            </span>
            <button
              type="button"
              aria-label="Keluar dari akun"
              className="vf-icon-button dashboard-mobile-logout"
              onClick={openLogoutModal}
            >
              <LogOut size={19} aria-hidden="true" />
            </button>
          </div>
        </header>

        <main id="konten" tabIndex={-1} className="dashboard-content">
          {children}
        </main>
      </div>

      {showLogoutModal && (
        <Modal
          title="Keluar dari akun?"
          description="Anda perlu masuk kembali untuk mengakses ruang kerja."
          busy={busy}
          onClose={() => setShowLogoutModal(false)}
        >
          <div className="vf-dialog-body">
            {error && (
              <div role="alert" className="vf-error">
                <AlertCircle size={17} aria-hidden="true" /> {error}
              </div>
            )}
            <div className="dashboard-account-preview">{account}</div>
          </div>

          <footer className="vf-dialog-actions">
            <button type="button" className="vf-button" disabled={busy} onClick={() => setShowLogoutModal(false)}>
              Batal
            </button>
            <button type="button" className="vf-button vf-button-primary" disabled={busy} onClick={handleLogout}>
              {busy && <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />}
              {busy ? 'Sedang keluar...' : 'Ya, keluar'}
            </button>
          </footer>
        </Modal>
      )}
    </div>
  )
}
