import { useState } from 'react'
import type { ReactNode } from 'react'

import {
  Route,
  LogOut,
  LoaderCircle,
  AlertCircle,
} from 'lucide-react'

import Modal from '../components/Modal'
import { useAuth } from '../hooks/useAuth'
import { getInitials } from '../utils/format'
import { getErrorMessage } from '../utils/error'

interface DashboardLayoutProps {
  children: ReactNode
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const { user, logout } = useAuth()

  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function openLogoutModal() {
    setError(null)
    setShowLogoutModal(true)
  }

  function closeLogoutModal() {
    if (busy) return

    setShowLogoutModal(false)
    setError(null)
  }

  async function handleLogout() {
    if (busy) return

    setBusy(true)
    setError(null)

    try {
      await logout()
      setShowLogoutModal(false)
    } catch (error) {
      setError(
        getErrorMessage(error, 'Gagal keluar dari akun.'),
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-canvas">

      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-8">

          {/* Identitas produk */}
          <div className="flex min-w-0 items-center gap-5">

            <div className="flex shrink-0 items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-md bg-product text-white">
                <Route size={19} strokeWidth={1.8} />
              </div>

              <span className="text-sm font-semibold tracking-tight">
                Visit Flow
              </span>
            </div>

            <div
              aria-hidden="true"
              className="hidden h-6 w-px bg-line sm:block"
            />

            <span
              aria-current="page"
              className="hidden text-sm text-muted sm:block"
            >
              Kunjungan
            </span>

          </div>

          {/* Informasi akun */}
          <div className="flex items-center gap-3 sm:gap-5">

            <div className="hidden items-center gap-2.5 md:flex">

              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-product">
                {getInitials(user?.name ?? 'Pengguna')}
              </div>

              <div className="min-w-0">
                <p className="max-w-40 truncate text-xs font-medium">
                  {user?.name}
                </p>

                <p className="mt-0.5 max-w-48 truncate text-[11px] text-muted">
                  {user?.email}
                </p>
              </div>

            </div>

            <button
              type="button"
              onClick={openLogoutModal}
              aria-label="Keluar dari akun"
              className="vf-button"
            >
              <LogOut size={15} strokeWidth={1.8} />

              <span>Keluar</span>
            </button>

          </div>

        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-7 sm:px-8 sm:py-8">
        {children}
      </main>

      {/* Konfirmasi keluar */}
      {showLogoutModal && (
        <Modal
          title="Keluar dari akun?"
          description="Anda perlu masuk kembali untuk mengakses ruang kerja."
          busy={busy}
          onClose={closeLogoutModal}
        >

          <div className="space-y-4 px-6 py-5">

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-negative"
              >
                <AlertCircle
                  size={17}
                  className="mt-0.5 shrink-0"
                />

                <p>{error}</p>
              </div>
            )}

            <div className="flex items-center gap-3 rounded-md border border-line bg-canvas p-3">

              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-product">
                {getInitials(user?.name ?? 'Pengguna')}
              </div>

              <div className="min-w-0">

                <p className="truncate text-sm font-medium">
                  {user?.name}
                </p>

                <p className="mt-0.5 truncate text-xs text-muted">
                  {user?.email}
                </p>

              </div>

            </div>

            <p className="text-sm leading-relaxed text-muted">
              Data kunjungan yang telah disimpan tidak akan terhapus.
            </p>

          </div>

          <footer className="flex justify-end gap-2 border-t border-line bg-zinc-50/60 px-6 py-4">

            <button
              type="button"
              disabled={busy}
              onClick={closeLogoutModal}
              className="vf-button"
            >
              Batal
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={handleLogout}
              className="vf-button vf-button-primary"
            >
              {busy ? (
                <LoaderCircle
                  size={15}
                  className="animate-spin"
                />
              ) : (
                <LogOut size={15} />
              )}

              {busy ? 'Sedang keluar...' : 'Ya, keluar'}
            </button>

          </footer>

        </Modal>
      )}

    </div>
  )
}