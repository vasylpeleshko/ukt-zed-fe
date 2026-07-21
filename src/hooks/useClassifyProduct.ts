import { useMutation } from '@tanstack/react-query'
import { classifyProduct } from '../api/client'
import { ApiError } from '../api/types'

function shouldRetry(failureCount: number, error: Error): boolean {
  if (failureCount >= 3) return false
  if (error instanceof ApiError) {
    return error.status === 429 || error.status >= 500
  }
  return false
}

export function useClassifyProduct() {
  return useMutation({
    mutationFn: (product: string) => classifyProduct(product),
    retry: shouldRetry,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
  })
}
