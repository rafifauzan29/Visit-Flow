import { Navigate, Outlet } from 'react-router'
import { LoaderCircle } from 'lucide-react'

import { useAuth } from '../hooks/useAuth'

interface ProtectedRouteProps {
  guestOnly?: boolean
}

export default function ProtectedRoute({
  guestOnly = false,
}: ProtectedRouteProps) {
  const { user, isLoading, error } = useAuth()

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-canvas">
        <div
          role="status"
          className="flex items-center gap-3 text-sm text-muted"
        >
          <LoaderCircle
            size={18}
            className="animate-spin"
          />

          Memeriksa sesi...
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-canvas p-6">
        <div className="w-full max-w-sm text-center">
          <h1 className="text-lg font-semibold text-ink">
            Tidak dapat terhubung
          </h1>

          <p className="mt-2 text-sm text-muted">
            {error}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover"
          >
            Coba lagi
          </button>
        </div>
      </main>
    )
  }

  if (guestOnly && user) {
    return <Navigate to="/dashboard" replace />
  }

  if (!guestOnly && !user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}