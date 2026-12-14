import { useEffect, useState } from 'react'

import { activitiesApi } from '../api/activities'
import { getErrorMessage } from '../utils/error'

import type {
  ActivityFilters,
  ActivityListResponse,
} from '../types'

interface ActivityResult {
  key: string
  data: ActivityListResponse | null
  error: string | null
}

export function useActivities(filters: ActivityFilters) {
  const [revision, setRevision] = useState(0)

  const [result, setResult] =
    useState<ActivityResult | null>(null)

  const key = JSON.stringify(filters) + revision

  useEffect(() => {
    const controller = new AbortController()

    async function fetchActivities() {
      try {
        const data = await activitiesApi.list(
          filters,
          controller.signal,
        )

        if (!controller.signal.aborted) {
          setResult({
            key,
            data,
            error: null,
          })
        }
      } catch (error) {
        if (controller.signal.aborted) return

        setResult({
          key,
          data: null,
          error: getErrorMessage(
            error,
            'Gagal memuat aktivitas kunjungan.',
          ),
        })
      }
    }

    void fetchActivities()

    return () => controller.abort()
  }, [filters, key])

  const isLoading = result?.key !== key

  function refresh() {
    setRevision((value) => value + 1)
  }

  return {
    activities: isLoading
      ? []
      : result?.data?.data ?? [],

    summary: isLoading
      ? null
      : result?.data?.summary ?? null,

    error: isLoading
      ? null
      : result?.error ?? null,

    isLoading,
    refresh,
  }
}