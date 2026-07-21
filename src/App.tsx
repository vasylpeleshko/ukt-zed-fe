import { useState } from 'react'
import { HealthBadge } from './components/HealthBadge'
import { ClassifyForm } from './components/ClassifyForm'
import { ResultPanel } from './components/ResultPanel'
import { useClassifyProduct } from './hooks/useClassifyProduct'
import { useHealth } from './hooks/useHealth'
import { ApiError } from './api/types'
import './App.css'

export default function App() {
  const health = useHealth()
  const classify = useClassifyProduct()
  const [lastQuery, setLastQuery] = useState('')

  const systemDown = health.data?.status === 'down' || health.isError

  function handleClassify(product: string) {
    setLastQuery(product)
    classify.mutate(product)
  }

  const errorMessage =
    classify.error instanceof ApiError
      ? classify.error.message
      : classify.error
        ? 'Не вдалося виконати класифікацію. Спробуйте ще раз.'
        : null

  return (
    <div className="app">
      <div className="app__atmosphere" aria-hidden />

      <header className="topbar">
        <HealthBadge
          data={health.data}
          isLoading={health.isLoading}
          isError={health.isError}
        />
      </header>

      <main className="hero">
        <div className="hero__brand">
          <p className="hero__eyebrow">Класифікатор товарів</p>
          <h1 className="hero__title">УКТ ЗЕД</h1>
          <p className="hero__lead">
            Введіть опис товару — система підбере код Української класифікації
            зовнішньоекономічної діяльності
          </p>
        </div>

        <ClassifyForm
          onSubmit={handleClassify}
          isPending={classify.isPending}
          disabled={systemDown}
        />

        {errorMessage && (
          <div className="alert alert--error" role="alert">
            {errorMessage}
          </div>
        )}

        {systemDown && !classify.isPending && (
          <div className="alert alert--warn" role="status">
            Backend недоступний. Перевірте, що API запущено на порту 3001.
          </div>
        )}

        {classify.data && lastQuery && !classify.isPending && (
          <ResultPanel result={classify.data} query={lastQuery} />
        )}
      </main>

      <footer className="footer">
        <span>UKT-ZED Classifier</span>
        <span>API · ukt-zed.onrender.com</span>
      </footer>
    </div>
  )
}
