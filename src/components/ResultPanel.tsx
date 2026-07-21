import { useEffect, useState } from 'react'
import type { ClassifyResult, UktzedCandidate } from '../api/types'
import { CandidatePicker } from './CandidatePicker'
import { ConfidenceMeter } from './ConfidenceMeter'

interface ResultPanelProps {
  result: ClassifyResult
  query: string
}

export function ResultPanel({ result, query }: ResultPanelProps) {
  const [picked, setPicked] = useState<UktzedCandidate | null>(null)

  useEffect(() => {
    setPicked(null)
  }, [result, query])

  const displayCode = picked?.code ?? result.code
  const displayName = picked?.name ?? result.name
  const showPicker = result.requiresReview || result.code === null

  function handleSelect(c: UktzedCandidate) {
    setPicked(c)
  }

  return (
    <section className="result" aria-live="polite">
      <header className="result__header">
        <p className="result__query">«{query}»</p>
        {result.requiresReview && (
          <span className="result__badge">Потребує перевірки</span>
        )}
      </header>

      <div className="result__main">
        {displayCode ? (
          <>
            <p className="result__code-label">Код УКТ ЗЕД</p>
            <p className="result__code">{displayCode}</p>
            {displayName && <p className="result__name">{displayName}</p>}
            {(result.group || picked?.groupCode) && (
              <p className="result__group">
                Група {(picked?.groupCode ?? result.group)}
              </p>
            )}
          </>
        ) : (
          <div className="result__empty">
            <p className="result__code-label">Код не визначено автоматично</p>
            <p className="result__empty-text">
              Оберіть позицію зі списку кандидатів нижче
            </p>
          </div>
        )}
      </div>

      <ConfidenceMeter
        value={result.confidence}
        requiresReview={result.requiresReview && !picked}
      />

      {result.reason && (
        <details className="result__reason" open={result.requiresReview}>
          <summary>Пояснення</summary>
          <p>{result.reason}</p>
        </details>
      )}

      {showPicker && (
        <CandidatePicker
          candidates={result.candidates}
          selectedCode={picked?.code ?? null}
          onSelect={handleSelect}
        />
      )}
    </section>
  )
}
