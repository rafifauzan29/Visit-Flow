import { lazy, Suspense } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router'

import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './layouts/ProtectedRoute'

import LoginPage from './pages/LoginPage'
import ActivitySkeleton from './components/ActivitySkeleton'

const DashboardPage = lazy(
  () => import('./pages/DashboardPage'),
)

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>

        <Routes>

          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route element={<ProtectedRoute guestOnly />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={
                <Suspense
                  fallback={
                    <main className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8">
                      <ActivitySkeleton />
                    </main>
                  }
                >
                  <DashboardPage />
                </Suspense>
              }
            />
          </Route>

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </AuthProvider>
    </BrowserRouter>
  )
}

export default App