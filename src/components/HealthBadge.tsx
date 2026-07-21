import type { HealthStats } from '../api/types'

const LABELS: Record<HealthStats['status'], string> = {
  ok: 'Система готова',
  degraded: 'Обмежений режим',
  down: 'Недоступна',
}

interface HealthBadgeProps {
  data?: HealthStats
  isLoading: boolean
  isError: boolean
}

export function HealthBadge({ data, isLoading, isError }: HealthBadgeProps) {
  const status = isError ? 'down' : (data?.status ?? 'down')
  const label = isLoading ? 'Перевірка…' : isError ? 'Немає звʼязку' : LABELS[status]

  return (
    <div className={`health-badge health-badge--${isLoading ? 'loading' : status}`} role="status">
      <span className="health-badge__dot" aria-hidden />
      <span className="health-badge__label">{label}</span>
      {data && !isLoading && !isError && (
        <span className="health-badge__meta">
          {data.positionsLoaded.toLocaleString('uk-UA')} позицій · {data.searchMode}
        </span>
      )}
    </div>
  )
}
