import api from './client'

import type {
  User,
  LoginPayload,
  LoginResponse,
  MessageResponse,
} from '../types'

export const authApi = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    await api.get('/sanctum/csrf-cookie')

    const response = await api.post<LoginResponse>(
      '/login',
      payload,
    )

    return response.data
  },

  async me(): Promise<User> {
    const response = await api.get<User>('/api/user')

    return response.data
  },

  async logout(): Promise<MessageResponse> {
    const response = await api.post<MessageResponse>('/logout')

    return response.data
  },
}