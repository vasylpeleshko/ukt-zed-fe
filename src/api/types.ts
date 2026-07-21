export interface UktzedCandidate {
  code: string
  name: string
  score: number
  groupCode: string
  searchContext?: string
}

export interface ClassifyResult {
  code: string | null
  name: string | null
  group: string | null
  confidence: number
  reason: string
  requiresReview: boolean
  candidates: UktzedCandidate[]
}

export interface HealthChecks {
  database: boolean
  positions: boolean
  embeddings: boolean
}

export interface HealthStats {
  status: 'ok' | 'degraded' | 'down'
  positionsLoaded: number
  embeddingsLoaded: number
  searchMode: string
  checks: HealthChecks
}

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}
