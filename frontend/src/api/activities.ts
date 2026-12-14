import api from './client'

import type {
  ActivityFilters,
  ActivityListResponse,
  CreateActivityPayload,
  UpdateActivityPayload,
  ActivityMutationResponse,
} from '../types'

export const activitiesApi = {
  async list(
    filters: ActivityFilters = {},
    signal?: AbortSignal,
  ): Promise<ActivityListResponse> {
    const response = await api.get<ActivityListResponse>(
      '/api/activities',
      {
        params: filters,
        signal,
      },
    )

    return response.data
  },

  async create(
    payload: CreateActivityPayload,
  ): Promise<ActivityMutationResponse> {
    const response = await api.post<ActivityMutationResponse>(
      '/api/activities',
      payload,
    )

    return response.data
  },

  async update(
    id: number,
    payload: UpdateActivityPayload,
  ): Promise<ActivityMutationResponse> {
    const response = await api.patch<ActivityMutationResponse>(
      `/api/activities/${id}`,
      payload,
    )

    return response.data
  },
}