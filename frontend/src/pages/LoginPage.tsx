import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  Route,
  Eye,
  EyeOff,
  LoaderCircle,
  AlertCircle,
} from 'lucide-react'

import { useAuth } from '../hooks/useAuth'
import { getErrorMessage } from '../utils/error'

export default function LoginPage() {
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) return

    setIsSubmitting(true)
    setError(null)

    try {
      await login({
        email: email.trim(),
        password,
      })
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          'Unable to sign in. Please try again.',
        ),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'h-11 w-full rounded-md border border-line bg-white px-3 text-sm text-ink placeholder:text-zinc-400 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15 disabled:bg-zinc-100'

  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa]">

      {/* Brand */}
      <header className="px-6 py-6 sm:px-10 sm:py-8">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-md bg-ink text-white">
            <Route size={19} strokeWidth={2} />
          </div>

          <span className="text-base font-semibold tracking-tight text-ink">
            Visit Flow
          </span>
        </div>
      </header>

      {/* Login form */}
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <section className="w-full max-w-[360px]">

          <div className="mb-8">
            <h1 className="text-[28px] font-semibold tracking-tight text-ink">
              Sign in
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              Enter your credentials to access your workspace.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            aria-busy={isSubmitting}
            className="space-y-5"
          >

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                <AlertCircle
                  size={17}
                  className="mt-0.5 shrink-0"
                />

                <span>{error}</span>
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-ink"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={isSubmitting}
                required
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-ink"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={isSubmitting}
                  required
                  className={`${inputClass} pr-11`}
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-brand text-sm font-medium text-white transition-colors hover:bg-brand-hover disabled:opacity-60"
            >
              {isSubmitting && (
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />
              )}

              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>

          </form>
        </section>
      </main>

      <footer className="px-6 py-6 text-center text-xs text-muted">
        Visit Flow · Sales visit management
      </footer>

    </div>
  )
}