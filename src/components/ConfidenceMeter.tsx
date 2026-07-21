interface ConfidenceMeterProps {
  value: number
  requiresReview: boolean
}

export function ConfidenceMeter({ value, requiresReview }: ConfidenceMeterProps) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100)
  const level = value >= 0.75 ? 'high' : value >= 0.45 ? 'mid' : 'low'

  return (
    <div className="confidence" data-level={level} data-review={requiresReview}>
      <div className="confidence__header">
        <span className="confidence__label">Впевненість</span>
        <span className="confidence__value">{pct}%</span>
      </div>
      <div className="confidence__track" role="meter" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="confidence__fill" style={{ width: `${pct}%` }} />
      </div>
      {requiresReview && (
        <p className="confidence__hint">Потрібен ручний вибір коду</p>
      )}
    </div>
  )
}
