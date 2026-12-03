import { useEffect, useRef } from 'react'
import type { ReviewTopic } from './reviewTopics'

interface ReviewDashboardProps {
  topics: ReviewTopic[]
  onClose: () => void
  onOpenCourse: (sheetId: string) => void
  onOpenLab: () => void
  onPractice: (skill: string) => void
  onDefer: (sheetId: string) => void
  onMastered: (sheetId: string) => void
}

export function ReviewDashboard({
  topics,
  onClose,
  onOpenCourse,
  onOpenLab,
  onPractice,
  onDefer,
  onMastered,
}: ReviewDashboardProps) {
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeButton.current?.focus()
  }, [])

  return (
    <div className="modal-backdrop review-backdrop">
      <section className="modal-card review-dashboard" role="dialog" aria-modal="true" aria-labelledby="review-dashboard-title">
        <button ref={closeButton} className="modal-close" onClick={onClose} aria-label="Fermer les notions à revoir">×</button>
        <div className="review-dashboard-header">
          <div className="eyebrow">TON PARCOURS AVEC PIX</div>
          <h2 id="review-dashboard-title">Mes notions à revoir</h2>
          <p>Les erreurs et les rappels font partie de l’apprentissage. Choisis librement ce que tu veux reprendre.</p>
        </div>
        {topics.length === 0 ? (
          <section className="review-empty" aria-live="polite">
            <span className="review-empty-icon" aria-hidden="true">✨</span>
            <h3>Aucune notion à revoir pour le moment</h3>
            <p>Continue ton parcours avec PIX. Les fiches que tu choisiras de revoir apparaîtront ici.</p>
            <button className="primary-button" onClick={onClose}>Retour au parcours</button>
          </section>
        ) : (
          <div className="review-topic-list">
            {topics.map((topic) => (
              <article className="review-topic-card" key={topic.id}>
                <div className="review-topic-heading">
                  <div>
                    <p className="course-subtitle">{topic.worldTitle}</p>
                    <h3>{topic.title}</h3>
                  </div>
                  <span className={`review-topic-status ${topic.status === 'À revoir' ? 'review-topic-status-active' : ''}`}>{topic.status}</span>
                </div>
                <p className="review-topic-why">
                  <strong>{topic.manual && !topic.adaptive ? 'Pourquoi ?' : 'Pourquoi PIX te le conseille ?'}</strong>
                  {' '}{topic.reasons.join(' ')}
                </p>
                <p className="review-topic-last-worked">
                  Dernier travail : {topic.lastWorkedAt
                    ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' }).format(new Date(topic.lastWorkedAt))
                    : 'aucune tentative enregistrée'}
                </p>
                <div className="review-topic-actions">
                  {topic.labReview ? (
                    <button className="primary-button" onClick={onOpenLab}>Réviser dans le Laboratoire de PIX</button>
                  ) : (
                    <>
                      <button className="primary-button" onClick={() => onPractice(topic.skill)} aria-label={`Faire un exercice sur ${topic.title}`}>Faire un exercice</button>
                      <button className="review-button" onClick={() => onOpenCourse(topic.id)}>Lire la fiche</button>
                      {topic.labRecommended && <button className="review-button" onClick={onOpenLab}>Explorer le laboratoire des variables</button>}
                      <button className="review-button" onClick={() => onDefer(topic.id)}>Reporter d’un jour</button>
                      <button className="review-button" onClick={() => onMastered(topic.id)}>Je maîtrise maintenant</button>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
