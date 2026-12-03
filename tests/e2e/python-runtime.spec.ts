import { expect, test } from '@playwright/test'
import { worlds, getActivityKey } from '../../src/content/worlds'
import { mathWorlds } from '../../src/content/mathWorlds'
import { courseForSkill, coursePages, courseSheets } from '../../src/content/courses'
import { referenceSolutions } from '../../src/content/reference-solutions.test-data'

const storageKey = 'python-quest-progress-v1'

test('the first PIX lesson is unfinished, offers useful feedback, and can be completed', async ({ page }) => {
  await page.goto('/')
  const editor = page.getByRole('textbox', { name: 'Code Python' })
  await expect(editor).toHaveValue('# Réveille PIX !\nprint("???")')
  await expect(page.getByText(/vies restantes|game over|plus de vies/i)).toHaveCount(0)

  await editor.fill('Print("Bonjour PIX")')
  await page.getByRole('button', { name: 'Tester mon code' }).click()
  await expect(page.getByText(/Python distingue les majuscules/)).toBeVisible({ timeout: 30_000 })
  await expect(editor).toHaveValue('Print("Bonjour PIX")')

  await editor.fill('print("Bonjour PIX")\nprint("texte en trop")')
  await page.getByRole('button', { name: 'Tester mon code' }).click()
  await expect(page.locator('.console-review')).toContainText('son affichage ne correspond pas encore', { timeout: 30_000 })

  await editor.fill(referenceSolutions['pix-hello'].solution)
  await page.getByRole('button', { name: 'Tester mon code' }).click()
  await expect(page.getByText('PIX ouvre les yeux ! Premier programme réussi.')).toBeVisible({ timeout: 30_000 })
  await expect(page.locator('.xp-chip')).toContainText('25 XP')

  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), storageKey)
  expect(saved.completed).toContain(getActivityKey(worlds[0].id, worlds[0].activities[0].id))
  expect(saved.drafts['pix-awakening:pix-hello']).toBe(referenceSolutions['pix-hello'].solution)
  expect(saved).not.toHaveProperty('bossLives')

  await page.reload()
  await expect(page.getByRole('textbox', { name: 'Code Python' })).toHaveValue(referenceSolutions['pix-hello'].solution)
  await expect(page.locator('.xp-chip')).toContainText('25 XP')
})

test('does not report a progress import as successful when storage fails', async ({ page }) => {
  await page.addInitScript(() => {
    const originalSetItem = Storage.prototype.setItem
    Storage.prototype.setItem = function (key, value) {
      if (key === 'python-quest-progress-v1' && sessionStorage.getItem('fail-progress-save') === 'true') {
        throw new DOMException('Storage quota exceeded', 'QuotaExceededError')
      }
      originalSetItem.call(this, key, value)
    }
  })
  await page.goto('/')
  await page.evaluate(() => sessionStorage.setItem('fail-progress-save', 'true'))
  await page.locator('input[type="file"]').setInputFiles({
    name: 'progress.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ version: 7, xp: 42, completed: [] })),
  })

  await expect(page.getByText(/Progression conservée uniquement jusqu’à la fermeture/)).toBeVisible()
  await expect(page.getByText('Progression importée.')).toHaveCount(0)
})

test('every world is reachable once its prerequisite activities are complete', async ({ page }) => {
  const completed = [...worlds, ...mathWorlds].flatMap((world) => world.activities.map((activity) => getActivityKey(world.id, activity.id)))
  await page.addInitScript(({ key, value }) => {
    if (sessionStorage.getItem('python-quest-e2e-seeded')) return
    localStorage.setItem(key, JSON.stringify(value))
    sessionStorage.setItem('python-quest-e2e-seeded', 'true')
  }, {
    key: storageKey,
    value: { version: 2, xp: 1080, completed, bossLives: {}, drafts: {} },
  })
  await page.goto('/')

  for (let index = 0; index < worlds.length; index += 1) {
    const world = worlds[index]
    await page.getByRole('button', { name: new RegExp(world.title) }).click()
    await expect(page.locator('.breadcrumb')).toContainText(world.title)
    await expect(page.getByRole('heading', { name: world.activities[0].heading })).toBeVisible()
  }
  await page.getByRole('button', { name: 'Missions mathématiques' }).click()
  for (let index = 0; index < mathWorlds.length; index += 1) {
    const world = mathWorlds[index]
    await page.getByRole('button', { name: new RegExp(world.title) }).click()
    await expect(page.locator('.breadcrumb')).toContainText(world.title)
    await expect(page.getByRole('heading', { name: world.activities[0].heading })).toBeVisible()
  }
})

test('bosses allow unlimited retries, preserve code, and offer optional targeted practice', async ({ page }) => {
  test.setTimeout(120_000)
  const world = worlds[0]
  const boss = world.activities.at(-1)
  if (!boss || boss.type !== 'code') throw new Error('Expected the first world to end with a coding boss.')
  const completed = world.activities.slice(0, -1).map((activity) => getActivityKey(world.id, activity.id))
  const bossKey = getActivityKey(world.id, boss.id)
  await page.addInitScript(({ key, value }) => {
    if (sessionStorage.getItem('python-quest-e2e-seeded')) return
    localStorage.setItem(key, JSON.stringify(value))
    sessionStorage.setItem('python-quest-e2e-seeded', 'true')
  }, {
    key: storageKey,
    value: { version: 2, xp: 160, completed, bossLives: {}, drafts: {} },
  })
  await page.goto('/')
  await page.locator('.activity-link').filter({ hasText: boss.title }).click()
  const editor = page.getByRole('textbox', { name: 'Code Python' })
  await expect(editor).toHaveValue('# À toi de programmer PIX !\n')
  await expect(page.locator('.example-box')).toHaveCount(0)
  await expect(page.locator('.hint-toggle')).toHaveCount(0)
  await expect(page.getByText(/essaie autant de fois que nécessaire/)).toBeVisible()

  await editor.fill('pass')
  for (let attempt = 1; attempt <= 10; attempt += 1) {
    await page.getByRole('button', { name: 'Tester mon programme' }).click()
    await expect(page.locator('.console-review')).toBeVisible({ timeout: 30_000 })
    await expect(editor).toHaveValue('pass')
  }
  await expect(page.getByRole('button', { name: 'Faire un entraînement ciblé avant de retenter ce défi' })).toBeVisible()
  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), storageKey)
  expect(saved).not.toHaveProperty('bossLives')
  expect(saved.learning[bossKey].attempts).toBe(10)
  expect(saved.xp).toBe(160)
  expect(saved.drafts[bossKey]).toBe('pass')
  await expect(page.getByRole('button', { name: 'Continuer le parcours et reprendre ce boss plus tard' })).toBeVisible()
  await page.getByRole('button', { name: 'Continuer le parcours et reprendre ce boss plus tard' }).click()
  await expect(page.locator('.breadcrumb')).toContainText(worlds[1].title)

  await page.reload()
  await page.getByRole('button', { name: new RegExp(world.title) }).click()
  await page.locator('.activity-link').filter({ hasText: boss.title }).click()
  await expect(editor).toHaveValue('pass')
  await page.getByRole('button', { name: 'Faire un entraînement ciblé avant de retenter ce défi' }).click()
  await expect(page.getByText(/Entraînement ciblé/)).toBeVisible()
  await page.getByRole('button', { name: 'Retourner au défi' }).click()
  await expect(editor).toHaveValue('pass')
  await editor.fill(referenceSolutions[boss.id].solution)
  await page.getByRole('button', { name: 'Tester mon programme' }).click()
  await expect(page.getByText('PIX est complètement réveillé. La porte de sortie de la base s’allume !')).toBeVisible({ timeout: 30_000 })
  await expect(page.locator('.xp-chip')).toContainText('185 XP')
})

test('saves reading preferences and executes a math activity with browser input', async ({ page }) => {
  const previousWorld = mathWorlds[0]
  const completed = previousWorld.activities.map((activity) => getActivityKey(previousWorld.id, activity.id))
  await page.addInitScript(({ key, value }) => localStorage.setItem(key, JSON.stringify(value)), {
    key: storageKey,
    value: { version: 3, xp: 0, completed, drafts: {}, learning: {}, reviews: [], preferences: { textSize: 'large' } },
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Ouvrir les réglages' }).click()
  await expect(page.getByLabel('Taille du texte')).toHaveValue('large')
  await page.getByLabel('Taille du texte').selectOption('normal')
  await page.getByLabel('Taille du texte').selectOption('large')
  await page.getByRole('button', { name: 'Fermer les réglages' }).click()
  await expect(page.locator('.app-shell')).toHaveClass(/text-large/)

  await page.getByRole('button', { name: 'Missions mathématiques' }).click()
  await page.getByRole('button', { name: /Pourcentages et grandeurs/ }).click()
  await page.locator('.activity-link').filter({ hasText: 'Entrée du tableau de bord' }).click()
  await expect(page.getByRole('textbox', { name: 'Entrées du programme' })).toHaveValue('150\n2')
  await page.getByRole('textbox', { name: 'Entrées du programme' }).fill('150\n2')
  await page.getByRole('textbox', { name: 'Code Python' }).fill('import math\ndistance = float(input())\nduree = float(input())\nvitesse = distance / duree\nprint(vitesse)')
  await page.getByRole('button', { name: 'Tester mon code' }).click()
  await expect(page.locator('.console-success')).toContainText('75', { timeout: 30_000 })
  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), storageKey)
  expect(saved.preferences.textSize).toBe('large')
  expect(saved.completed).toContain('math-percentages:math-percentages-input')

  await page.getByRole('button', { name: 'Interro' }).click()
  await page.getByRole('combobox', { name: 'Parcours' }).selectOption('math')
  await page.getByRole('combobox', { name: 'Durée' }).selectOption('10')
  await page.getByRole('button', { name: 'Commencer l’interro' }).click()
  await expect(page.locator('.assessment-banner')).toContainText('Interro mathématiques')
  await expect(page.locator('.assessment-banner')).toContainText('Question 1/5')
  await expect(page.getByRole('button', { name: 'Question suivante' })).toBeDisabled()
})

test('schedules and completes a different-context review after repeated difficulty', async ({ page }) => {
  await page.goto('/')
  const editor = page.getByRole('textbox', { name: 'Code Python' })
  await editor.fill('print("Signal différent")')
  for (let attempt = 0; attempt < 2; attempt += 1) {
    await page.getByRole('button', { name: 'Tester mon code' }).click()
    await expect(page.locator('.console-review')).toBeVisible({ timeout: 30_000 })
  }
  await editor.fill(referenceSolutions['pix-hello'].solution)
  await page.getByRole('button', { name: 'Tester mon code' }).click()
  await expect(page.getByText('PIX ouvre les yeux ! Premier programme réussi.')).toBeVisible({ timeout: 30_000 })

  await page.locator('.activity-link').filter({ hasText: 'Vérification rapide' }).click()
  await page.getByRole('radio', { name: 'print("Salut")', exact: true }).check()
  await page.getByRole('button', { name: 'Vérifier ma réponse' }).click()
  await expect(page.getByText(/Bien vu/)).toBeVisible()
  await expect(page.getByRole('button', { name: /Révision rapide/ })).toContainText('1')
  await page.getByRole('button', { name: /Révision rapide/ }).click()
  await expect(page.locator('.targeted-practice-banner')).toContainText('nouveau contexte')
  await expect(page.locator('.breadcrumb')).toContainText('État du système')
  await page.getByRole('textbox', { name: 'Code Python' }).fill(referenceSolutions['pix-status'].solution)
  await page.getByRole('button', { name: 'Tester mon code' }).click()
  await expect(page.locator('.console-success')).toContainText('actif', { timeout: 30_000 })
  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), storageKey)
  expect(saved.reviews).toHaveLength(0)
})

test('a wrong answer to a quiz explains the concept and can be corrected', async ({ page }) => {
  await page.goto('/')
  await page.locator('.activity-link').filter({ hasText: 'Vérification rapide' }).click()
  await page.getByRole('radio', { name: 'PRINT("Salut")', exact: true }).check()
  await page.getByRole('button', { name: 'Vérifier ma réponse' }).click()
  await expect(page.getByText(/Pas encore/)).toBeVisible()
  await expect(page.locator('.teaching-feedback')).toContainText(/minuscules/)

  await page.getByRole('radio', { name: 'print("Salut")', exact: true }).check()
  await page.getByRole('button', { name: 'Vérifier ma réponse' }).click()
  await expect(page.getByText(/Bien vu/)).toBeVisible()
})

test('courses run examples independently, preserve mission drafts, and save review progress', async ({ page }) => {
  await page.goto('/')
  const editor = page.getByRole('textbox', { name: 'Code Python' })
  await editor.fill('print("mon brouillon reste intact")')
  const sheet = courseForSkill(worlds[0].activities[0].skill)
  if (!sheet) throw new Error('Expected a course sheet for the first Python skill.')
  await page.getByRole('button', { name: 'Ouvrir le cours associé à cette notion' }).click()
  await expect(page.getByRole('dialog', { name: 'Boîte de cours de PIX' })).toBeVisible()
  await expect(page.getByRole('heading', { name: sheet.title })).toBeVisible()

  const example = page.getByRole('textbox', { name: `Exemple de code : ${sheet.title}` })
  await example.fill('print("exemple isolé")')
  await page.getByRole('button', { name: 'Essayer l’exemple' }).click()
  await expect(page.locator('.course-output')).toContainText('exemple isolé', { timeout: 30_000 })
  await page.getByRole('button', { name: 'Marquer « À revoir »' }).click()
  await page.getByRole('button', { name: 'Je pense avoir compris' }).click()

  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), storageKey)
  expect(saved.drafts['pix-awakening:pix-hello']).toBe('print("mon brouillon reste intact")')
  expect(saved.learning['pix-awakening:pix-hello']).toBeUndefined()
  expect(saved.xp).toBe(0)
  expect(saved.courseProgress[sheet.id]).toMatchObject({ viewed: true, understood: true, markedForReview: true, completed: false })
  expect(saved.courseProgress[sheet.id].exampleRuns).toBe(1)
  expect(saved.courseDrafts[sheet.id]).toBe('print("exemple isolé")')

  await page.getByRole('button', { name: 'Fermer le cours' }).click()
  await expect(editor).toHaveValue('print("mon brouillon reste intact")')
  await page.getByRole('button', { name: /Notions à revoir/ }).click()
  await expect(page.getByRole('dialog', { name: 'Mes notions à revoir' })).toBeVisible()
  await expect(page.locator('.review-topic-card')).toContainText(sheet.title)
  await page.getByRole('button', { name: 'Lire la fiche' }).click()
  await expect(page.getByRole('dialog', { name: 'Boîte de cours de PIX' })).toBeVisible()
  await page.getByRole('button', { name: 'Retirer « À revoir »' }).click()
  await page.getByRole('button', { name: 'Fermer le cours' }).click()
  await page.getByRole('button', { name: 'Notions à revoir' }).click()
  await expect(page.getByText('Aucune notion à revoir pour le moment')).toBeVisible()
})

test('course catalog shows a world overview and review topics can be deferred', async ({ page }) => {
  const sheet = courseSheets[0]
  await page.addInitScript(({ key, id }) => {
    localStorage.setItem(key, JSON.stringify({
      version: 6,
      xp: 0,
      completed: [],
      drafts: {},
      learning: {},
      reviews: [],
      courseProgress: {
        [id]: { activeMs: 0, exampleRuns: 0, completed: false, markedForReview: true, viewed: true, understood: false },
      },
      courseDrafts: {},
      reviewSkills: [],
      preferences: {
        readingFont: 'standard',
        textSize: 'large',
        lineSpacing: 'standard',
        textSpacing: 'standard',
        displayDensity: 'standard',
        readingPreset: 'default',
      },
      deferredCourseReviews: {},
    }))
  }, { key: storageKey, id: sheet.id })
  await page.goto('/')
  await page.getByRole('button', { name: 'Cours de ce monde' }).click()
  await expect(page.getByRole('heading', { name: coursePages[0].title })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Dans ce monde, tu vas apprendre à' })).toBeVisible()

  const firstWorld = page.getByRole('button', { name: new RegExp(`Monde 1 · ${coursePages[0].title}`) })
  const secondWorld = page.getByRole('button', { name: new RegExp(`Monde 2 · ${coursePages[1].title}`) })
  await secondWorld.click()
  await expect(firstWorld).toHaveAttribute('aria-expanded', 'false')
  await expect(secondWorld).toHaveAttribute('aria-expanded', 'true')
  const secondSheet = courseSheets.find((candidate) => candidate.worldId === coursePages[1].worldId)
  if (!secondSheet) throw new Error('Expected atomic sheets in the second world.')
  await page.locator('.course-sheet-links').getByRole('button', { name: new RegExp(secondSheet.title) }).click()
  await expect(page.getByRole('heading', { name: secondSheet.title })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Mini-question' })).toBeVisible()

  await page.getByRole('button', { name: 'Fermer le cours' }).click()
  await page.getByRole('button', { name: /Notions à revoir/ }).click()
  await expect(page.locator('.review-topic-card')).toContainText(sheet.title)
  await page.getByRole('button', { name: 'Reporter d’un jour' }).click()
  await expect(page.getByText('Aucune notion à revoir pour le moment')).toBeVisible()
  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), storageKey)
  expect(saved.deferredCourseReviews[sheet.id]).toBeGreaterThan(Date.now())
})

test('a learner can mark a review topic understood without deleting attempt history', async ({ page }) => {
  const sheet = courseForSkill(worlds[0].activities[0].skill)
  if (!sheet) throw new Error('Expected a course sheet for the first Python skill.')
  const activityKey = getActivityKey(worlds[0].id, worlds[0].activities[0].id)
  await page.addInitScript(({ key, skill, activityKey }) => {
    localStorage.setItem(key, JSON.stringify({
      version: 6,
      xp: 0,
      completed: [],
      drafts: {},
      learning: {
        [activityKey]: {
          skill,
          attempts: 2,
          codeRuns: 2,
          errors: { 'incorrect-answer': 2 },
          finalSuccess: false,
          mastery: 'in-progress',
          lastAttemptAt: Date.now() - 1000,
        },
      },
      reviews: [],
      courseProgress: {},
      courseDrafts: {},
      reviewSkills: [skill],
      preferences: {
        readingFont: 'standard',
        textSize: 'large',
        lineSpacing: 'standard',
        textSpacing: 'standard',
        displayDensity: 'standard',
        readingPreset: 'default',
      },
      deferredCourseReviews: {},
    }))
  }, { key: storageKey, skill: sheet.skill, activityKey })
  await page.goto('/')
  await page.getByRole('button', { name: /Notions à revoir/ }).click()
  await expect(page.locator('.review-topic-card')).toContainText(sheet.title)
  await page.getByRole('button', { name: 'Je maîtrise maintenant' }).click()
  await expect(page.getByText('Aucune notion à revoir pour le moment')).toBeVisible()

  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), storageKey)
  expect(saved.learning[activityKey].attempts).toBe(2)
  expect(saved.courseProgress[sheet.id]).toMatchObject({ understood: true, markedForReview: false })
  expect(saved.courseProgress[sheet.id].reviewDismissedAt).toBeGreaterThan(0)
  expect(saved.reviewSkills).not.toContain(sheet.skill)
})

test('the development-only Activity Inspector verifies the real starter and reference solution', async ({ page }) => {
  test.skip(process.env.PLAYWRIGHT_PRODUCTION === 'true', 'The Activity Inspector is intentionally excluded from production.')
  await page.goto('/?qa=1')
  await expect(page.getByRole('dialog', { name: 'Activity Inspector' })).toBeVisible()
  await page.getByRole('button', { name: 'Tester starter et solution' }).click()
  await expect(page.getByText('Starter : ne valide pas · Référence : réussit')).toBeVisible({ timeout: 30_000 })
  await page.getByRole('button', { name: 'Fermer Activity Inspector' }).click()
  await expect(page.getByRole('dialog', { name: 'Activity Inspector' })).toHaveCount(0)
})

test('Fais passer PIX accepts the exact program stated in the mission', async ({ page }) => {
  const bossWorld = worlds.find((world) => world.activities.some((activity) => activity.id === 'gate-boss'))
  if (!bossWorld) throw new Error('Expected the Fais passer PIX boss.')
  const boss = bossWorld.activities.find((activity) => activity.id === 'gate-boss')
  if (!boss || boss.type !== 'code') throw new Error('Expected the Fais passer PIX boss to be a coding activity.')
  const completed = [...worlds, ...mathWorlds].flatMap((world) => world.activities
    .filter((activity) => activity.id !== 'gate-boss')
    .map((activity) => getActivityKey(world.id, activity.id)))

  await page.addInitScript(({ key, completedKeys }) => {
    localStorage.setItem(key, JSON.stringify({ version: 2, xp: 0, completed: completedKeys, drafts: {} }))
  }, { key: storageKey, completedKeys: completed })
  await page.goto('/')
  await page.getByRole('button', { name: new RegExp(bossWorld.title) }).click()
  await page.locator('.activity-link').filter({ hasText: boss.title }).click()
  await expect(page.getByRole('heading', { name: 'Fais passer PIX' })).toBeVisible()

  const code = [
    'badge = True',
    'energie = 80',
    'niveau = 2',
    '',
    'if badge and energie >= 50 and niveau >= 2:',
    '    decision = "SORTIE AUTORISÉE"',
    'else:',
    '    decision = "SORTIE INTERDITE"',
    '',
    'print(decision)',
  ].join('\n')
  await page.getByRole('textbox', { name: 'Code Python' }).fill(code)
  await page.getByRole('button', { name: 'Tester mon programme' }).click()

  await expect(page.locator('.console')).toContainText('SORTIE AUTORISÉE', { timeout: 30_000 })
  await expect(page.locator('.console-success')).toHaveText('SORTIE AUTORISÉE', { timeout: 30_000 })
  await expect(page.getByText('Le sas s’ouvre ! PIX et toi quittez la base.')).toBeVisible()
})
