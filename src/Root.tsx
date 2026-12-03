import { lazy, Suspense } from 'react'
import App from './App'

const DevLabSolutionsPage = import.meta.env.DEV
  ? lazy(() => import('./qa/LabSolutionsPage').then(({ LabSolutionsPage }) => ({ default: LabSolutionsPage })))
  : null

export default function Root() {
  const isLabSolutionsRoute = import.meta.env.DEV
    && new URLSearchParams(window.location.search).get('qa') === 'lab-solutions'

  if (isLabSolutionsRoute && DevLabSolutionsPage) {
    return (
      <Suspense fallback={<p role="status">Chargement du contrôle pédagogique…</p>}>
        <DevLabSolutionsPage />
      </Suspense>
    )
  }
  return <App />
}
