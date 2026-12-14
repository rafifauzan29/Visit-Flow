import { createContext } from 'react'

import type {
  User,
  LoginPayload,
} from '../types'

export interface AuthContextValue {
  user: User | null
  isLoading: boolean
  error: string | null

  login: (payload: LoginPayload) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext =
  createContext<AuthContextValue | undefined>(undefined)