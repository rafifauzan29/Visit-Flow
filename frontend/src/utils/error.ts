import axios from 'axios'
import type { ApiError } from '../types'

export function getErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
): string {
  if (axios.isAxiosError<ApiError>(error)) {
    if (!error.response) {
      return 'Unable to connect to the server. Please try again.'
    }

    const status = error.response.status
    const data = error.response.data

    if (status === 419) {
      return 'Your session has expired. Please refresh the page.'
    }

    if (status === 429) {
      return 'Too many attempts. Please try again later.'
    }

    if (status === 422 && data?.errors) {
      const messages = Object.values(data.errors).flat()

      if (messages.length > 0) {
        return messages[0]
      }
    }

    if (status >= 500) {
      return 'The server encountered an error. Please try again.'
    }

    return data?.message || fallback
  }

  return fallback
}