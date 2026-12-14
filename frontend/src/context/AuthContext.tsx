import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import axios from 'axios'

import { AuthContext } from './auth-context'
import { authApi } from '../api/auth'
import { getErrorMessage } from '../utils/error'

import type {
  User,
  LoginPayload,
} from '../types'

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function initializeAuth() {
      try {
        const currentUser = await authApi.me()

        if (active) {
          setUser(currentUser)
        }
      } catch (error) {
        if (!active) return

        if (
          axios.isAxiosError(error) &&
          [401, 419].includes(error.response?.status ?? 0)
        ) {
          setUser(null)
        } else {
          setError(getErrorMessage(error))
        }
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    }

    void initializeAuth()

    return () => {
      active = false
    }
  }, [])

  async function login(payload: LoginPayload) {
    await authApi.login(payload)

    const currentUser = await authApi.me()

    setUser(currentUser)
    setError(null)
  }

  async function logout() {
    try {
      await authApi.logout()
    } catch (error) {
      if (
        !axios.isAxiosError(error) ||
        error.response?.status !== 401
      ) {
        throw error
      }
    }

    setUser(null)
    setError(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        error,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}