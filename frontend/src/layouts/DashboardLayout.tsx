import { useState } from 'react'
import type { ReactNode } from 'react'

import {
  Route,
  LogOut,
  LoaderCircle,
} from 'lucide-react'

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

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleLogout() {
    setBusy(true)
    setError(null)

    try {
      await logout()
    } catch (error) {
      setError(
        getErrorMessage(error, 'Unable to sign out.'),
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">

      <header className="sticky top-0 z-20 border-b border-line bg-white">

        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-8">

          <div className="flex h-full items-center gap-8">
            <div className="flex shrink-0 items-center gap-2.5">

              <div className="flex size-8 items-center justify-center rounded-md bg-ink text-white">
                <Route size={19} />
              </div>

              <span className="text-sm font-semibold tracking-tight">
                Visit Flow
              </span>
            </div>

            <nav
              aria-label="Main navigation"
              className="hidden h-full sm:flex"
            >
              <span
                aria-current="page"
                className="flex h-full items-center border-b-2 border-ink px-1 text-[13px] font-medium"
              >
                Activities
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">

            <div className="hidden items-center gap-2.5 md:flex">
              <div className="flex size-8 items-center justify-center rounded-full bg-zinc-100 text-[11px] font-semibold text-zinc-600">
                {getInitials(user?.name ?? 'User')}
              </div>

              <div>
                <p className="text-xs font-medium">
                  {user?.name}
                </p>

                <p className="mt-0.5 text-[11px] text-muted">
                  {user?.email}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={busy}
              aria-label="Sign out"
              title="Sign out"
              className="vf-button"
            >
              {busy ? (
                <LoaderCircle
                  size={15}
                  className="animate-spin"
                />
              ) : (
                <LogOut size={15} />
              )}

              <span className="hidden sm:inline">
                Sign out
              </span>
            </button>

          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-4 py-7 sm:px-8 sm:py-9">

        {error && (
          <p
            role="alert"
            className="mb-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-negative"
          >
            {error}
          </p>
        )}

        {children}

      </main>
    </div>
  )
}