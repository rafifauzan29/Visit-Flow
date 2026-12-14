import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  Route,
  Eye,
  EyeOff,
  LoaderCircle,
  AlertCircle,
  CalendarDays,
  ListFilter,
  CircleCheck,
} from 'lucide-react'

import { useAuth } from '../hooks/useAuth'
import { getErrorMessage } from '../utils/error'

const features = [
  {
    icon: CalendarDays,
    title: 'Rencana kunjungan',
    description: 'Atur jadwal kunjungan sales.',
  },
  {
    icon: ListFilter,
    title: 'Pencarian dan filter',
    description: 'Temukan data kunjungan dengan mudah.',
  },
  {
    icon: CircleCheck,
    title: 'Pemantauan status',
    description: 'Pantau setiap aktivitas kunjungan.',
  },
]

export default function LoginPage() {
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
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
          'Gagal masuk. Silakan coba lagi.',
        ),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'h-11 w-full rounded-md border border-line bg-white px-3 text-sm text-ink placeholder:text-zinc-400 transition-colors disabled:bg-zinc-100 disabled:opacity-70'

  return (
    <div className="grid min-h-dvh bg-white lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">

      {/* Panel informasi desktop */}
      <aside className="hidden p-3 lg:block">

        <div className="flex h-full min-h-[640px] flex-col justify-between rounded-lg border border-line bg-canvas p-8 xl:p-12">

          {/* Identitas aplikasi */}
          <div className="flex items-center gap-3">

            <div className="flex size-10 items-center justify-center rounded-lg bg-ink text-white">
              <Route
                size={23}
                strokeWidth={1.8}
              />
            </div>

            <span className="text-lg font-semibold tracking-tight text-ink">
              Visit Flow
            </span>

          </div>

          {/* Informasi produk */}
          <div className="mx-auto w-full max-w-md py-12">

            <h2 className="text-[36px] font-semibold leading-[1.2] tracking-tight text-ink xl:text-[42px]">
              Manajemen
              <br />
              kunjungan sales.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              Rencanakan dan pantau aktivitas kunjungan
              dalam satu sistem yang terintegrasi.
            </p>

            {/* Daftar fitur */}
            <div className="mt-9 divide-y divide-line rounded-lg border border-line bg-white">

              {features.map((feature) => {
                const Icon = feature.icon

                return (
                  <div
                    key={feature.title}
                    className="flex items-center gap-4 px-5 py-4"
                  >

                    <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-zinc-600">

                      <Icon
                        size={19}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />

                    </div>

                    <div className="min-w-0">

                      <h3 className="text-sm font-medium text-ink">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {feature.description}
                      </p>

                    </div>

                  </div>
                )
              })}

            </div>

          </div>

          <p className="text-xs text-muted">
            Visit Flow — Sistem manajemen kunjungan
          </p>

        </div>

      </aside>

      {/* Area autentikasi */}
      <div className="flex min-h-dvh flex-col">

        {/* Identitas aplikasi pada mobile */}
        <header className="px-6 py-6 sm:px-10 lg:hidden">

          <div className="flex items-center gap-2.5">

            <div className="flex size-9 items-center justify-center rounded-md bg-ink text-white">

              <Route
                size={21}
                strokeWidth={1.8}
              />

            </div>

            <span className="text-base font-semibold tracking-tight text-ink">
              Visit Flow
            </span>

          </div>

        </header>

        {/* Form masuk */}
        <main className="flex flex-1 items-center justify-center px-6 py-12 sm:px-10">

          <section
            aria-labelledby="login-title"
            className="w-full max-w-[380px]"
          >

            {/* Judul formulir */}
            <div className="mb-8">

              <h1
                id="login-title"
                className="text-[28px] font-semibold tracking-tight text-ink sm:text-[32px]"
              >
                Masuk ke akun
              </h1>

              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Gunakan akun Anda untuk melanjutkan.
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              aria-busy={isSubmitting}
              className="space-y-5"
            >

              {/* Pesan kesalahan */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 px-4 py-3"
                >

                  <AlertCircle
                    size={18}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-negative"
                  />

                  <div>

                    <p className="text-sm font-medium text-red-800">
                      Gagal masuk
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-red-700">
                      {error}
                    </p>

                  </div>

                </div>
              )}

              {/* Alamat email */}
              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Alamat email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="nama@perusahaan.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setError(null)
                  }}
                  disabled={isSubmitting}
                  required
                  className={inputClass}
                />

              </div>

              {/* Kata sandi */}
              <div>

                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Kata sandi
                </label>

                <div className="relative">

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Masukkan kata sandi"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value)
                      setError(null)
                    }}
                    disabled={isSubmitting}
                    required
                    className={`${inputClass} pr-12`}
                  />

                  <button
                    type="button"
                    aria-label={
                      showPassword
                        ? 'Sembunyikan kata sandi'
                        : 'Tampilkan kata sandi'
                    }
                    onClick={() =>
                      setShowPassword((value) => !value)
                    }
                    disabled={isSubmitting}
                    className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded text-muted transition-colors hover:bg-zinc-100 hover:text-ink disabled:opacity-50"
                  >

                    {showPassword ? (
                      <EyeOff
                        size={17}
                        strokeWidth={1.8}
                      />
                    ) : (
                      <Eye
                        size={17}
                        strokeWidth={1.8}
                      />
                    )}

                  </button>

                </div>

              </div>

              {/* Tombol masuk */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover disabled:opacity-60"
              >

                {isSubmitting && (
                  <LoaderCircle
                    size={17}
                    className="animate-spin"
                    aria-hidden="true"
                  />
                )}

                {isSubmitting
                  ? 'Sedang masuk...'
                  : 'Masuk'}

              </button>

            </form>

          </section>

        </main>

        {/* Bagian bawah halaman */}
        <footer className="px-6 py-6 text-center text-xs text-muted">
          Visit Flow
          <span className="mx-2 text-zinc-300">·</span>
          Manajemen kunjungan sales
        </footer>

      </div>

    </div>
  )
}