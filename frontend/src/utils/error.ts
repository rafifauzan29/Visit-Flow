import axios from 'axios'
import type { ApiError } from '../types'

const fieldLabels: Record<string, string> = {
  email: 'Alamat email',
  password: 'Kata sandi',
  entityId: 'Entitas',
  segment: 'Segmen',
  visitDate: 'Tanggal kunjungan',
  salesName: 'Nama sales',
  status: 'Status kunjungan',
  search: 'Pencarian',
  from: 'Tanggal awal',
  to: 'Tanggal akhir',
}

const translatedMessages: Record<string, string> = {
  'Invalid email or password.':
    'Email atau kata sandi salah.',

  'The selected segment does not match the entity.':
    'Segmen yang dipilih tidak sesuai dengan entitas.',

  'The selected entity is not available.':
    'Entitas yang dipilih tidak tersedia.',

  'End date must be after or equal to start date.':
    'Tanggal akhir tidak boleh sebelum tanggal awal.',
}

export function getErrorMessage(
  error: unknown,
  fallback = 'Terjadi kesalahan. Silakan coba lagi.',
): string {
  if (!axios.isAxiosError<ApiError>(error)) {
    return fallback
  }

  if (!error.response) {
    return 'Tidak dapat terhubung ke server. Periksa koneksi Anda.'
  }

  const status = error.response.status
  const data = error.response.data

  if (data?.message && translatedMessages[data.message]) {
    return translatedMessages[data.message]
  }

  switch (status) {
    case 401:
      return 'Sesi Anda telah berakhir. Silakan masuk kembali.'

    case 403:
      return 'Anda tidak memiliki izin untuk melakukan tindakan ini.'

    case 404:
      return 'Data yang diminta tidak ditemukan.'

    case 419:
      return 'Sesi Anda telah kedaluwarsa. Silakan muat ulang halaman.'

    case 422: {
      const errors = data?.errors ?? {}

      for (const [field, messages] of Object.entries(errors)) {
        for (const message of messages) {
          if (translatedMessages[message]) {
            return translatedMessages[message]
          }
        }

        const label = fieldLabels[field] ?? 'Data masukan'

        return `${label} tidak valid. Silakan periksa kembali.`
      }

      return 'Data yang dimasukkan belum sesuai. Silakan periksa kembali.'
    }

    case 429:
      return 'Terlalu banyak percobaan. Silakan coba lagi beberapa saat.'

    default:
      if (status >= 500) {
        return 'Terjadi gangguan pada server. Silakan coba lagi.'
      }

      return fallback
  }
}