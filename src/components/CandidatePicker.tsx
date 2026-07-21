import type { UktzedCandidate } from '../api/types'

interface CandidatePickerProps {
  candidates: UktzedCandidate[]
  selectedCode: string | null
  onSelect: (candidate: UktzedCandidate) => void
}

export function CandidatePicker({
  candidates,
  selectedCode,
  onSelect,
}: CandidatePickerProps) {
  if (candidates.length === 0) return null

  return (
    <div className="candidates">
      <h3 className="candidates__title">Оберіть код УКТ ЗЕД</h3>
      <p className="candidates__subtitle">
        Система знайшла кілька відповідностей — підтвердіть потрібну позицію
      </p>
      <ul className="candidates__list" role="listbox" aria-label="Кандидати кодів">
        {candidates.map((c, i) => {
          const selected = selectedCode === c.code
          return (
            <li key={`${c.code}-${i}`}>
              <button
                type="button"
                role="option"
                aria-selected={selected}
                className={`candidates__item${selected ? ' is-selected' : ''}`}
                onClick={() => onSelect(c)}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <span className="candidates__code">{c.code}</span>
                <span className="candidates__name">{c.name}</span>
                <span className="candidates__score">{Math.round(c.score * 100)}%</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
