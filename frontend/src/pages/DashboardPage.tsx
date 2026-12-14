import { useState } from 'react'
import { Route, LogOut, LoaderCircle } from 'lucide-react'

import { useAuth } from '../hooks/useAuth'
import { getErrorMessage } from '../utils/error'

export default function DashboardPage() {
  const { user, logout } = useAuth()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleLogout() {
    setIsSubmitting(true)
    setError(null)

    try {
      await logout()
    } catch (error) {
      setError(getErrorMessage(error, 'Unable to sign out.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-canvas">

      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">

          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-md bg-ink text-white">
              <Route size={19} />
            </div>

            <span className="font-semibold tracking-tight">
              Visit Flow
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm font-medium sm:block">
              {user?.name}
            </span>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isSubmitting}
              className="flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm font-medium hover:bg-zinc-50 disabled:opacity-50"
            >
              {isSubmitting ? (
                <LoaderCircle
                  size={16}
                  className="animate-spin"
                />
              ) : (
                <LogOut size={16} />
              )}

              Sign out
            </button>
          </div>

        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">

        {error && (
          <p
            role="alert"
            className="mb-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <h1 className="text-2xl font-semibold tracking-tight">
          Visit activities
        </h1>

        <p className="mt-2 text-sm text-muted">
          Welcome, {user?.name}.
        </p>

        <div className="mt-6 rounded-lg border border-line bg-white p-6">
          <h2 className="text-sm font-medium">
            Account information
          </h2>

          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-muted">Name</dt>
              <dd className="mt-1 font-medium">
                {user?.name}
              </dd>
            </div>

            <div>
              <dt className="text-muted">Email</dt>
              <dd className="mt-1 font-medium">
                {user?.email}
              </dd>
            </div>

            <div>
              <dt className="text-muted">Session status</dt>
              <dd className="mt-1 text-positive">
                Authenticated
              </dd>
            </div>
          </dl>
        </div>

      </main>
    </div>
  )
}