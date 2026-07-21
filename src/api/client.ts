import type { ClassifyResult, HealthStats } from './types'
import { ApiError } from './types'

const API_BASE =
  import.meta.env.VITE_UKTZED_API_URL ?? 'http://localhost:3001/api/v1'
const API_KEY = import.meta.env.VITE_UKTZED_API_KEY as string | undefined

function headers(): HeadersInit {
  return {
    'Content-Type': 'application/json',
    ...(API_KEY ? { 'X-API-Key': API_KEY } : {}),
  }
}

async function parseError(res: Response): Promise<never> {
  const body = await res.json().catch(() => ({}))
  const message = Array.isArray(body.message)
    ? body.message.join(', ')
    : (body.message ?? `HTTP ${res.status}`)
  throw new ApiError(String(message), res.status)
}

export async function classifyProduct(product: string): Promise<ClassifyResult> {
  const res = await fetch(`${API_BASE}/classify`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ product }),
  })

  if (!res.ok) await parseError(res)
  return res.json()
}

export async function fetchHealth(): Promise<HealthStats> {
  const res = await fetch(`${API_BASE}/health`, {
    headers: headers(),
  })

  if (!res.ok) await parseError(res)
  return res.json()
}
