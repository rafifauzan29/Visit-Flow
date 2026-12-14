import { useState } from 'react'
import type { FormEvent } from 'react'
import { AlertCircle, ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail } from 'lucide-react'

import visitRoute from '../assets/visit-route.webp'
import BrandMark from '../components/BrandMark'
import { useAuth } from '../hooks/useAuth'
import { getErrorMessage } from '../utils/error'
import './login.css'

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
      await login({ email: email.trim(), password })
    } catch (error) {
      setError(getErrorMessage(error, 'Gagal masuk. Silakan coba lagi.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="login-layout">
      <main className="login-main" aria-labelledby="login-title">
        <div className="login-content">
          <BrandMark />

          <header className="login-heading">
            <h1 id="login-title">Masuk ke Visit Flow</h1>
            <p>Gunakan akun Anda untuk mengelola kunjungan sales.</p>
          </header>

          <form className="login-form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
            {error && (
              <div role="alert" className="vf-error">
                <AlertCircle size={18} aria-hidden="true" />
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="vf-label">Alamat email</label>
              <div className="login-field">
                <Mail size={18} className="login-field-icon" aria-hidden="true" />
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
                  className="vf-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="vf-label">Kata sandi</label>
              <div className="login-field login-field-password">
                <LockKeyhole size={18} className="login-field-icon" aria-hidden="true" />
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
                  className="vf-input"
                />
                <button
                  type="button"
                  className="vf-icon-button login-password-toggle"
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  aria-controls="password"
                  onClick={() => setShowPassword((value) => !value)}
                  disabled={isSubmitting}
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <button type="submit" className="vf-button vf-button-primary login-submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <><LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> Sedang masuk...</>
              ) : (
                <>Masuk <ArrowRight size={18} aria-hidden="true" /></>
              )}
            </button>
          </form>

          <p className="login-help">Butuh akses? Hubungi admin tim Anda.</p>
        </div>
      </main>

      <section className="login-visual" aria-labelledby="login-visual-title">
        <img src={visitRoute} alt="" fetchPriority="high" width="1000" height="1250" />
        <div className="login-visual-copy">
          <h2 id="login-visual-title">Dari rencana ke lapangan.</h2>
          <p>Susun jadwal, catat kunjungan, dan pantau progres tim sales Anda.</p>
        </div>
      </section>
    </div>
  )
}
