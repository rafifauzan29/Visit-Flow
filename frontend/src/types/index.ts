export type Segment = 'B2B' | 'B2G'

export type VisitStatus = 'VISITED' | 'NOT_VISITED'

export interface User {
  id: number
  name: string
  email: string
}

export interface Entity {
  id: number
  name: string
  type: string
  segment: Segment
  region: string
  is_master: boolean
}

export interface Activity {
  id: number
  user_id: number
  entity_id: number
  segment: Segment
  visit_date: string
  status: VisitStatus
  sales_name: string
  entity: Entity
  created_at: string
  updated_at: string
}

export interface ActivitySummary {
  total: number
  visited: number
  not_visited: number
}

export interface ActivityFilters {
  search?: string
  segment?: Segment
  status?: VisitStatus
  from?: string
  to?: string
}

export interface EntityFilters {
  segment?: Segment
  search?: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginResponse {
  message: string
  user: User
}

export interface ActivityListResponse {
  data: Activity[]
  summary: ActivitySummary
}

export interface EntityListResponse {
  data: Entity[]
  source: 'master' | 'history' | null
}

export interface CreateActivityPayload {
  entityId: number
  segment: Segment
  visitDate: string
  salesName?: string
}

export interface UpdateActivityPayload {
  status: VisitStatus
}

export interface ActivityMutationResponse {
  message: string
  data: Activity
}

export interface MessageResponse {
  message: string
}

export interface ApiError {
  message: string
  errors?: Record<string, string[]>
}