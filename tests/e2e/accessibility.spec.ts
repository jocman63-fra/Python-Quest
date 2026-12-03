import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { getActivityKey, worlds } from '../../src/content/worlds'

async function expectNoAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
}

test('has no axe-core violations across target viewports', async ({ page }) => {
  const viewports = [
    { width: 320, height: 568 },
    { width: 768, height: 1024 },
    { width: 1366, height: 768 },
    { width: 1920, height: 1080 },
  ]
  for (const viewport of viewports) {
    await page.setViewportSize(viewport)
    await page.goto('/')
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations, `axe-core at ${viewport.width}x${viewport.height}`).toEqual([])

    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      page: document.documentElement.scrollWidth,
    }))
    expect(dimensions.page, `page must not overflow at ${viewport.width}px`).toBeLessThanOrEqual(dimensions.viewport)
  }
})

test('keeps the editor and primary action inside a 320px viewport and remains readable at 200% zoom', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/')
  await expect(page.getByRole('textbox', { name: 'Code Python' })).toBeVisible()
  const runButton = await page.getByRole('button', { name: 'Tester mon code' }).boundingBox()
  expect(runButton).not.toBeNull()
  expect(runButton!.x + runButton!.width).toBeLessThanOrEqual(320)

  await page.evaluate(() => { document.documentElement.style.zoom = '200%' })
  await expect(page.getByRole('textbox', { name: 'Code Python' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Tester mon code' })).toBeVisible()
})

test('keeps the course modal usable and free of overflow on a 320px screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Ouvrir le cours associé à cette notion' }).click()
  await expect(page.getByRole('dialog', { name: 'Boîte de cours de PIX' })).toBeVisible()
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth,
    textSize: Number.parseFloat(getComputedStyle(document.querySelector('.course-section p')!).fontSize),
  }))
  expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport)
  expect(dimensions.textSize).toBeGreaterThanOrEqual(15)
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})

test('reading settings are keyboard operable, persist locally, and leave learning records unchanged', async ({ page }) => {
  const key = 'python-quest-progress-v1'
  const initialLearning = {
    'pix-awakening:pix-hello': {
      skill: 'python-foundations',
      activeMs: 1200,
      attempts: 2,
      codeRuns: 2,
      errors: { 'undefined-name': 1 },
      hintsUsed: 1,
      solutionViewed: false,
      finalSuccess: false,
      autonomousSuccess: false,
      guidedSuccess: false,
      abandoned: false,
      mastery: 'in-progress',
    },
  }
  await page.addInitScript(({ storageKey, learning }) => {
    localStorage.setItem(storageKey, JSON.stringify({
      version: 5,
      xp: 45,
      completed: [],
      drafts: {},
      learning,
      reviews: [],
      courseProgress: {},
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
    }))
  }, { storageKey: key, learning: initialLearning })

  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/')
  const settingsTrigger = page.getByRole('button', { name: 'Ouvrir les réglages' })
  await settingsTrigger.click()
  await expect(page.getByRole('button', { name: 'Fermer les réglages' })).toBeFocused()

  await page.getByLabel('Police de lecture').selectOption('verdana')
  await page.getByLabel('Taille du texte').selectOption('very-large')
  await page.getByLabel('Interligne').selectOption('very-airy')
  await page.getByLabel('Espacement du texte').selectOption('wide')
  await page.getByLabel('Densité d’affichage').selectOption('comfort')
  await expect(page.locator('.settings-preview-prose')).toHaveCSS('font-size', '21px')
  const previewCodeFont = await page.locator('.settings-preview-code').evaluate((element) => getComputedStyle(element).fontFamily)
  expect(previewCodeFont).toMatch(/ui-monospace|Cascadia|Consolas|monospace/i)
  await expect(page.locator('.app-shell')).toHaveClass(/text-spacing-wide/)

  const settingsA11y = await new AxeBuilder({ page }).analyze()
  expect(settingsA11y.violations).toEqual([])

  await page.keyboard.press('Shift+Tab')
  await expect(page.getByLabel('Densité d’affichage')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Fermer les réglages' })).toBeFocused()

  await page.waitForTimeout(11_000)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Réglages' })).toHaveCount(0)
  await expect(settingsTrigger).toBeFocused()
  const saved = await page.evaluate((storageKey) => JSON.parse(localStorage.getItem(storageKey) ?? 'null'), key)
  expect(saved.preferences).toEqual({
    readingFont: 'verdana',
    textSize: 'very-large',
    lineSpacing: 'very-airy',
    textSpacing: 'wide',
    displayDensity: 'comfort',
    readingPreset: 'custom',
  })
  expect(saved.xp).toBe(45)
  expect(saved.completed).toEqual([])
  expect(saved.learning['pix-awakening:pix-hello']).toMatchObject({
    activeMs: expect.any(Number),
    attempts: 2,
    errors: { 'undefined-name': 1 },
    mastery: 'in-progress',
  })
  expect(saved.learning['pix-awakening:pix-hello'].activeMs).toBeLessThan(5000)

  await page.getByRole('button', { name: 'Ouvrir les réglages' }).click()
  await page.getByRole('button', { name: 'Confort de lecture' }).click()
  await expect(page.getByLabel('Police de lecture')).toHaveValue('verdana')
  await expect(page.getByLabel('Interligne')).toHaveValue('airy')
  await expect(page.getByLabel('Densité d’affichage')).toHaveValue('comfort')
  await page.getByRole('button', { name: 'Par défaut' }).click()
  await expect(page.getByLabel('Police de lecture')).toHaveValue('standard')
  await expect(page.getByRole('button', { name: 'Par défaut' })).toHaveAttribute('aria-pressed', 'true')
})

test('survives WCAG text-spacing overrides at all requested viewport sizes', async ({ page }) => {
  const viewports = [
    { width: 320, height: 568 },
    { width: 768, height: 1024 },
    { width: 1366, height: 768 },
    { width: 1920, height: 1080 },
  ]
  await page.goto('/')
  await page.getByRole('button', { name: 'Ouvrir les réglages' }).click()
  await page.getByRole('button', { name: 'Confort de lecture' }).click()
  await page.getByLabel('Taille du texte').selectOption('very-large')
  await page.getByLabel('Interligne').selectOption('very-airy')
  await page.getByLabel('Espacement du texte').selectOption('wide')
  await page.getByRole('button', { name: 'Fermer les réglages' }).click()

  for (const viewport of viewports) {
    await page.setViewportSize(viewport)
    await page.reload()
    await page.addStyleTag({
      content: `
        body :not(pre):not(code):not(textarea) {
          line-height: 1.5 !important;
          letter-spacing: .12em !important;
          word-spacing: .16em !important;
        }
        p { margin-block-end: 2em !important; }
      `,
    })
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      page: document.documentElement.scrollWidth,
      overflow: [...document.querySelectorAll<HTMLElement>('body *')]
        .map((element) => ({ element, rect: element.getBoundingClientRect() }))
        .filter(({ rect }) => rect.right > document.documentElement.clientWidth + 1)
        .slice(0, 12)
        .map(({ element, rect }) => ({
          tag: element.tagName,
          className: element.className,
          text: element.innerText.slice(0, 45),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
        })),
    }))
    expect(dimensions.page, `text spacing at ${viewport.width}x${viewport.height}: ${JSON.stringify(dimensions.overflow)}`).toBeLessThanOrEqual(dimensions.viewport)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('button', { name: /Tester mon code/ })).toBeVisible()
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations, `axe-core with text spacing at ${viewport.width}px`).toEqual([])
    if (viewport.width === 1920) {
      const maxWidth = await page.locator('.mission-description').evaluate((element) => getComputedStyle(element).maxWidth)
      expect(maxWidth).not.toBe('none')
    }
  }
})

test('keeps code, quiz, debug, boss, course, toolbox, and review states accessible', async ({ page }) => {
  test.setTimeout(60_000)
  const completed = worlds.flatMap((world) => world.activities.map((activity) => getActivityKey(world.id, activity.id)))
  await page.addInitScript(({ storageKey, completed }) => {
    localStorage.setItem(storageKey, JSON.stringify({
      version: 5,
      xp: 0,
      completed,
      drafts: {},
      learning: {},
      reviews: [],
      courseProgress: {},
      courseDrafts: {},
      reviewSkills: ['python-foundations'],
      preferences: {
        readingFont: 'standard',
        textSize: 'large',
        lineSpacing: 'standard',
        textSpacing: 'standard',
        displayDensity: 'standard',
        readingPreset: 'default',
      },
    }))
  }, { storageKey: 'python-quest-progress-v1', completed })

  await page.setViewportSize({ width: 768, height: 1024 })
  await page.goto('/')
  await expectNoAxeViolations(page)

  const quiz = worlds.flatMap((world) => world.activities).find((activity) => activity.type === 'quiz')
  if (!quiz) throw new Error('Expected a quiz activity for accessibility coverage.')
  await page.locator('.activity-link').filter({ hasText: quiz.title }).click()
  await expect(page.locator('.quiz-content')).toBeVisible()
  await expectNoAxeViolations(page)

  const debugWorld = worlds.find((world) => world.activities.some((activity) => activity.type === 'debug'))
  const debug = debugWorld?.activities.find((activity) => activity.type === 'debug')
  if (!debugWorld || !debug) throw new Error('Expected a debug activity for accessibility coverage.')
  await page.getByRole('button', { name: new RegExp(debugWorld.title) }).click()
  await page.locator('.activity-link').filter({ hasText: debug.title }).click()
  await expect(page.locator('.editor-card')).toBeVisible()
  await expectNoAxeViolations(page)

  const bossWorld = worlds[0]
  const boss = bossWorld.activities.find((activity) => activity.type === 'code' && activity.level === 'boss')
  if (!boss) throw new Error('Expected a Python boss for accessibility coverage.')
  await page.getByRole('button', { name: new RegExp(bossWorld.title) }).click()
  await page.locator('.activity-link').filter({ hasText: boss.title }).click()
  await expect(page.getByRole('heading', { name: 'BOSS — MISSION AUTONOME' })).toBeVisible()
  await expectNoAxeViolations(page)

  await page.getByRole('button', { name: 'Ouvrir la boîte à outils Python' }).click()
  await expectNoAxeViolations(page)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Boîte à outils Python' })).toHaveCount(0)

  await page.getByRole('button', { name: 'Notions à revoir' }).click()
  await expect(page.getByRole('dialog', { name: 'Mes notions à revoir' })).toBeVisible()
  await expectNoAxeViolations(page)
  await page.getByRole('button', { name: 'Fermer les notions à revoir' }).click()

  await page.getByRole('button', { name: 'Ouvrir le cours associé à cette notion' }).click()
  await expect(page.locator('.course-modal')).toBeVisible()
  await expectNoAxeViolations(page)
  await page.getByRole('button', { name: 'Fermer le cours' }).click()
})
