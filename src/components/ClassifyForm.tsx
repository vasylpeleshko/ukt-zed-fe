import { useState } from 'react'
import type { FormEvent } from 'react'

const EXAMPLES = [
  'мотузка поліпропіленова для пакування',
  'тунець',
  'риба',
  'сир твердий',
] as const

const MAX_LENGTH = 2000

interface ClassifyFormProps {
  onSubmit: (product: string) => void
  isPending: boolean
  disabled?: boolean
}

export function ClassifyForm({ onSubmit, isPending, disabled }: ClassifyFormProps) {
  const [product, setProduct] = useState('')
  const trimmed = product.trim()
  const tooLong = product.length > MAX_LENGTH
  const canSubmit = trimmed.length > 0 && !tooLong && !isPending && !disabled

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    onSubmit(trimmed)
  }

  return (
    <form className="classify-form" onSubmit={handleSubmit}>
      <label className="classify-form__label" htmlFor="product">
        Опис товару
      </label>
      <div className="classify-form__field">
        <textarea
          id="product"
          name="product"
          className="classify-form__input"
          placeholder="Наприклад: мотузка поліпропіленова для пакування"
          rows={3}
          maxLength={MAX_LENGTH + 50}
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          disabled={isPending}
          autoComplete="off"
        />
        <div className="classify-form__meta">
          <span className={tooLong ? 'is-error' : undefined}>
            {product.length} / {MAX_LENGTH}
          </span>
        </div>
      </div>

      <div className="classify-form__examples">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            className="classify-form__chip"
            disabled={isPending}
            onClick={() => setProduct(ex)}
          >
            {ex}
          </button>
        ))}
      </div>

      <button type="submit" className="classify-form__submit" disabled={!canSubmit}>
        {isPending ? (
          <>
            <span className="spinner" aria-hidden />
            Класифікація…
          </>
        ) : (
          'Визначити код'
        )}
      </button>
    </form>
  )
}
