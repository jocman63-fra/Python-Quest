import { describe, expect, it } from 'vitest'
import { gradeQuiz, worlds, type QuizActivity } from './worlds'
import { mathWorlds } from './mathWorlds'

describe('all quiz activities', () => {
  const quizzes = [...worlds, ...mathWorlds].flatMap((world) => world.activities.filter((activity): activity is QuizActivity => activity.type === 'quiz'))

  it('accept every authored correct response', () => {
    expect(quizzes).toHaveLength(26)
    for (const quiz of quizzes) {
      expect(gradeQuiz(quiz, quiz.validation.acceptedAnswers), quiz.id).toBe(true)
    }
  })

  it('rejects a wrong response for every quiz format', () => {
    for (const quiz of quizzes) {
      const wrong = quiz.format === 'short'
        ? ['réponse volontairement fausse']
        : quiz.format === 'multiple'
          ? [...quiz.validation.acceptedAnswers, quiz.options?.find((option) => !quiz.validation.acceptedAnswers.includes(option.id))?.id ?? 'invalid']
          : [quiz.options?.find((option) => !quiz.validation.acceptedAnswers.includes(option.id))?.id ?? 'invalid']
      expect(gradeQuiz(quiz, wrong), quiz.id).toBe(false)
    }
  })
})
