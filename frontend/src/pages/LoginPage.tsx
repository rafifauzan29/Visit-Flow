import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  Route,
  Eye,
  EyeOff,
  LoaderCircle,
  AlertCircle,
  Plus,
} from 'lucide-react'

import { useAuth } from '../hooks/useAuth'
import { getErrorMessage } from '../utils/error'

const previewActivities = [
  {
    name: 'PT Sukses Selalu',
    segment: 'B2B',
    date: '15 Des',
    visited: true,
  },
  {
    name: 'Melati',
    segment: 'B2G',
    date: '16 Des',
    visited: false,
  },
  {
    name: 'Kantor Layanan Mawar',
    segment: 'B2G',
    date: '18 Des',
    visited: false,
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
    'h-12 w-full rounded-md border border-line bg-white px-3.5 text-sm text-ink placeholder:text-zinc-400 disabled:bg-zinc-100 disabled:opacity-70'

  return (
    <div className="grid min-h-dvh bg-white lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">

      {/* Area autentikasi */}
      <div className="flex min-h-dvh flex-col">

        <header className="px-6 py-7 sm:px-12 sm:py-9">

          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-md bg-product text-white">
              <Route size={21} strokeWidth={1.8} />
            </div>

            <span className="text-base font-semibold tracking-tight">
              Visit Flow
            </span>
          </div>

        </header>

        <main className="flex flex-1 items-center justify-center px-6 py-12 sm:px-12">

          <section
            aria-labelledby="login-title"
            className="w-full max-w-[380px]"
          >

            <div className="mb-9">

              <h1
                id="login-title"
                className="text-3xl font-semibold tracking-tight text-ink sm:text-[34px]"
              >
                Selamat datang.
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Masuk untuk mengelola kunjungan Anda.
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
                  className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-3.5 text-sm text-negative"
                >
                  <AlertCircle
                    size={18}
                    className="mt-0.5 shrink-0"
                  />

                  <div>
                    <p className="font-medium">
                      Gagal masuk
                    </p>

                    <p className="mt-1 text-xs leading-relaxed">
                      {error}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Alamat email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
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

              <div>

                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium"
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
                    className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded text-muted hover:bg-zinc-100 hover:text-ink"
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>

                </div>

              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover disabled:opacity-60"
              >
                {isSubmitting && (
                  <LoaderCircle
                    size={17}
                    className="animate-spin"
                    aria-hidden="true"
                  />
                )}

                {isSubmitting ? 'Sedang masuk...' : 'Masuk'}
              </button>

            </form>

          </section>

        </main>

        <footer className="px-6 py-7 text-xs text-muted sm:px-12">
          Visit Flow · Manajemen kunjungan
        </footer>

      </div>

      {/* Panel pratinjau produk */}
      <aside className="hidden min-w-0 p-3 lg:block">

        <div className="flex h-full min-h-[620px] flex-col justify-between overflow-hidden rounded-lg bg-product p-8 text-white xl:p-12">

          <div className="text-xs font-medium tracking-wide text-blue-200">
            VISIT FLOW / RUANG KERJA
          </div>

          <div className="mx-auto w-full max-w-xl py-10">

            <h2 className="text-[34px] font-semibold leading-tight tracking-tight xl:text-[42px]">
              Setiap kunjungan,
              <br />
              lebih terorganisir.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              Kelola jadwal, entitas, dan status kunjungan
              dalam satu ruang kerja.
            </p>

            {/* Pratinjau statis, bukan data akun pengguna */}
            <div className="mt-9 overflow-hidden rounded-lg border border-white/20 bg-white text-ink shadow-xl">

              <div className="flex items-center gap-2 border-b border-line bg-slate-50 px-4 py-3">

                <div
                  aria-hidden="true"
                  className="flex gap-1.5"
                >
                  <span className="size-2 rounded-full bg-zinc-300" />
                  <span className="size-2 rounded-full bg-zinc-300" />
                  <span className="size-2 rounded-full bg-zinc-300" />
                </div>

                <p className="ml-2 text-[11px] text-muted">
                  Visit Flow / Kunjungan
                </p>

              </div>

              <div className="p-5">

                <div className="mb-5 flex items-center justify-between gap-2">

                  <div>
                    <p className="text-sm font-semibold">
                      Rencana kunjungan
                    </p>

                    <p className="mt-1 text-[10px] text-muted">
                      Daftar aktivitas sales
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-1 rounded bg-brand px-2.5 py-1.5 text-[10px] font-medium text-white"
                  >
                    <Plus size={11} />
                    Tambah
                  </span>

                </div>

                <div className="overflow-hidden rounded-md border border-line">

                  <div className="grid grid-cols-[minmax(0,1.5fr)_0.6fr_1fr] gap-2 border-b border-line bg-slate-50 px-3 py-2.5 text-[10px] font-medium text-muted">
                    <span>Entitas</span>
                    <span>Tanggal</span>
                    <span>Status</span>
                  </div>

                  {previewActivities.map((activity) => (
                    <div
                      key={activity.name}
                      className="grid grid-cols-[minmax(0,1.5fr)_0.6fr_1fr] items-center gap-2 border-b border-line px-3 py-3 last:border-b-0"
                    >

                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium">
                          {activity.name}
                        </p>

                        <p className="mt-1 text-[10px] text-muted">
                          {activity.segment}
                        </p>
                      </div>

                      <p className="text-[10px] text-muted">
                        {activity.date}
                      </p>

                      <div className="flex items-center gap-1.5">

                        <span
                          className={`size-1.5 shrink-0 rounded-full ${
                            activity.visited
                              ? 'bg-positive'
                              : 'bg-pending'
                          }`}
                        />

                        <p
                          className={`text-[10px] ${
                            activity.visited
                              ? 'text-positive'
                              : 'text-pending'
                          }`}
                        >
                          {activity.visited
                            ? 'Sudah dikunjungi'
                            : 'Belum dikunjungi'}
                        </p>

                      </div>

                    </div>
                  ))}

                </div>

                <p className="mt-4 text-[10px] text-muted">
                  Pratinjau · Data contoh
                </p>

              </div>

            </div>

          </div>

          <p className="text-xs text-slate-300">
            Sistem manajemen aktivitas kunjungan sales.
          </p>

        </div>

      </aside>

    </div>
  )
}