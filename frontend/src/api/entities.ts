import api from './client'

import type {
  EntityFilters,
  EntityListResponse,
} from '../types'

export const entitiesApi = {
  async list(
    filters: EntityFilters = {},
    signal?: AbortSignal,
  ): Promise<EntityListResponse> {
    const response = await api.get<EntityListResponse>(
      '/api/entities',
      {
        params: filters,
        signal,
      },
    )

    return response.data
  },
}