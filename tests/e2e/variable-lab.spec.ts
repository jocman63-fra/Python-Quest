import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page, type TestInfo } from '@playwright/test'

async function openVariableLab(page: Page) {
  await page.goto('./')
  await page.getByRole('button', { name: 'Ouvrir le Laboratoire de PIX' }).click()
  await expect(page.getByRole('dialog', { name: 'Aide PIX à mémoriser' })).toBeVisible()
}

async function capture(page: Page, testInfo: TestInfo, name: string) {
  await page.screenshot({
    path: testInfo.outputPath(`${name}.png`),
    fullPage: true,
    animations: 'disabled',
  })
}

async function buildAssignment(page: Page, name: string, value: string) {
  await page.getByRole('button', { name: `Ajouter la carte ${name}` }).click()
  await page.getByRole('button', { name: 'Ajouter la carte =' }).click()
  await page.getByRole('button', { name: `Ajouter la carte ${value}` }).click()
}

async function reachUnderstandStep(page: Page) {
  await openVariableLab(page)
  await buildAssignment(page, 'energie', '100')
  await page.getByRole('button', { name: '▶ Tester' }).click()
  await expect(page.getByRole('heading', { name: '✓ Bien joué ! PIX reçoit 100 unités.' })).toBeVisible({ timeout: 60_000 })
  await page.getByRole('button', { name: 'Continuer', exact: true }).click()
  await buildAssignment(page, 'carburant', '60')
  await page.getByRole('button', { name: '▶ Tester' }).click()
  await expect(page.getByRole('heading', { name: 'PIX doit d’abord mémoriser son énergie, puis l’afficher.' }))
    .toBeVisible({ timeout: 60_000 })
}

test('First Contact shows one task, one line, three cards, and one action', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await openVariableLab(page)
  await expect(page.getByRole('heading', { name: 'PIX n’a plus d’énergie.' })).toBeVisible()
  await expect(page.getByText('Donne 100 unités d’énergie à PIX.')).toBeVisible()
  await expect(page.getByRole('progressbar')).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: 'Étapes du laboratoire' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Ajouter la carte/ })).toHaveCount(3)
  await expect(page.getByRole('group', { name: 'Ligne unique' })).toContainText('Dépose une carte ici')
  await expect(page.getByRole('button', { name: '▶ Tester' })).toBeEnabled()
  await expect(page.locator('.lab-actions button')).toHaveCount(1)
  await expect(page.getByRole('heading', { name: 'PROGRAMME' })).toHaveCount(0)
  await expect(page.getByLabel('Code Python généré')).toHaveCount(0)
  await expect(page.getByLabel('Mémoire de PIX pour la mission en cours')).toHaveCount(0)
  await expect(page.getByLabel('Console Python')).toHaveCount(0)
  await capture(page, testInfo, 'first-contact-start')

  await page.getByRole('button', { name: '▶ Tester' }).click()
  await expect(page.getByText('Il manque le nom energie.')).toBeVisible()
  await buildAssignment(page, 'energie', '100')
  await page.getByRole('button', { name: '▶ Tester' }).click()

  await expect(page.getByRole('heading', { name: '✓ Bien joué ! PIX reçoit 100 unités.' })).toBeVisible({ timeout: 60_000 })
  await expect(page.getByText('energie : 0 → 100')).toBeVisible()
  await expect(page.getByLabel('Code Python exécuté')).toHaveText('energie = 100')
  await expect(page.getByText(/Une variable est un nom qui mémorise une valeur\./)).not.toBeVisible()
  await page.getByText('Comprendre pourquoi').click()
  await expect(page.getByText(/Une variable est un nom qui mémorise une valeur\./)).toBeVisible()
  await capture(page, testInfo, 'first-contact-result')

  await page.getByRole('button', { name: 'Continuer', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Le réservoir doit contenir 60 unités.' })).toBeVisible()
  await expect(page.getByText('Écris une instruction avec carburant et 60.')).toBeVisible()
  await expect(page.getByRole('group', { name: 'Ligne unique' })).toContainText('Dépose une carte ici')
  await expect(page.getByRole('heading', { name: 'PROGRAMME' })).toHaveCount(0)
})

test('orders the two preloaded instructions and completes the two-line activity', async ({ page }) => {
  await reachUnderstandStep(page)
  const layoutColumns = await page.locator('.lab-layout').evaluate((element) => (
    getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).length
  ))
  expect(layoutColumns).toBe(1)
  await expect(page.getByLabel('Code Python généré')).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Ajouter la carte/ })).toHaveCount(0)
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

  await page.getByRole('button', { name: '▶ Tester' }).click()
  await expect(page.getByText('Place energie = 80 avant print(energie), puis exécute les deux instructions.')).toBeVisible()
  await expect(page.getByLabel('Code Python généré')).toHaveText('print(energie)\nenergie = 80')
  await page.getByText('Actions de la ligne 2').click()
  await page.getByRole('button', { name: 'Déplacer la ligne 2 vers le haut' }).click()
  await page.getByRole('button', { name: '▶ Tester' }).click()
  await page.getByRole('button', { name: '▶ Exécuter la suite' }).click()
  await expect(page.getByRole('heading', { name: 'PIX reçoit d’abord 80 unités, puis sa réserve passe à 50.' })).toBeVisible()
})

test('undo and redo restore a line order before the learner completes the activity', async ({ page }) => {
  await reachUnderstandStep(page)
  await page.getByRole('button', { name: '▶ Tester' }).click()

  await page.getByText('Actions de la ligne 2').click()
  await page.getByRole('button', { name: 'Déplacer la ligne 2 vers le haut' }).click()
  await expect(page.getByRole('button', { name: /01\. Sélectionner la ligne 1 : energie = 80/ })).toBeVisible()
  await page.getByText('Autres actions').click()
  await page.getByRole('button', { name: /Annuler/ }).click()
  await expect(page.getByRole('button', { name: /01\. Sélectionner la ligne 1 : print\(energie\)/ })).toBeVisible()
  await page.getByRole('button', { name: /Rétablir/ }).click()
  await expect(page.getByRole('button', { name: /01\. Sélectionner la ligne 1 : energie = 80/ })).toBeVisible()
  await page.getByRole('button', { name: '▶ Tester' }).click()
  await page.getByRole('button', { name: '▶ Exécuter la suite' }).click()
  await expect(page.getByRole('heading', { name: 'PIX reçoit d’abord 80 unités, puis sa réserve passe à 50.' })).toBeVisible()
})

test('reorders preloaded lines, predicts the replaced value, and persists completion', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1920, height: 1080 })
  await reachUnderstandStep(page)
  await expect(page.getByLabel('Code Python généré')).toHaveCount(0)
  await page.getByRole('button', { name: '▶ Tester' }).click()
  await page.getByText('Actions de la ligne 2').click()
  await page.getByRole('button', { name: 'Déplacer la ligne 2 vers le haut' }).click()
  await page.getByRole('button', { name: '▶ Tester' }).click()
  await page.getByRole('button', { name: '▶ Exécuter la suite' }).click()
  await expect(page.getByRole('heading', { name: 'PIX reçoit d’abord 80 unités, puis sa réserve passe à 50.' })).toBeVisible()

  await expect(page.getByRole('button', { name: /Insérer une ligne/ })).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Ajouter la carte/ })).toHaveCount(0)
  await page.getByText('Actions de la ligne 3').click()
  await page.getByRole('button', { name: 'Déplacer la ligne 3 vers le haut' }).click()
  await capture(page, testInfo, 'overwrite-three-lines')

  await page.getByRole('button', { name: '▶ Tester' }).click()
  await page.getByRole('button', { name: '▶ Exécuter la suite' }).click()
  await page.getByRole('button', { name: '▶ Exécuter la suite' }).click()
  await expect(page.getByText('Lecture energie → 50')).toBeVisible()
  await expect(page.getByLabel('Console Python')).toContainText('50')
  await page.getByRole('button', { name: '50', exact: true }).click()
  await expect(page.getByText(/Tu as placé la nouvelle valeur avant print/)).toBeVisible()

  await page.getByLabel('Valeur de carburant').fill('60')
  await page.getByLabel('Nom de variable').fill('batteries')
  await page.getByRole('button', { name: 'Valider', exact: true }).click()
  await page.getByLabel('Ton programme Python').fill('niveau = 3')
  await page.getByRole('button', { name: 'Exécuter avec Python' }).click()
  await expect(page.getByText('Tu as créé et vérifié la variable avec le vrai moteur Python.')).toBeVisible({
    timeout: 60_000,
  })
  await capture(page, testInfo, 'program-success')

  await page.getByRole('button', { name: 'Fermer le Laboratoire de PIX' }).click()
  await page.reload()
  await page.getByRole('button', { name: 'Ouvrir le Laboratoire de PIX' }).click()
  await expect(page.getByRole('heading', { name: 'Autonomie Python atteinte' })).toBeVisible()
  await expect(page.getByText(/6 \/ 6 étapes/)).toBeVisible()
})

test('keeps First Contact accessible at 320px, 200% zoom, and very-large reading size', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await openVariableLab(page)

  for (const viewport of [
    { width: 320, height: 568 },
    { width: 768, height: 1024 },
    { width: 1366, height: 768 },
    { width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize(viewport)
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      page: document.documentElement.scrollWidth,
    }))
    expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport)
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    if (viewport.width === 320) await capture(page, testInfo, 'lab-320px')
  }

  await page.setViewportSize({ width: 320, height: 568 })
  await page.evaluate(() => { document.documentElement.style.zoom = '200%' })
  await expect(page.getByRole('heading', { name: 'Aide PIX à mémoriser' })).toBeVisible()
  await capture(page, testInfo, 'lab-200-percent-zoom')
  await page.evaluate(() => { document.documentElement.style.removeProperty('zoom') })
  await page.getByRole('button', { name: 'Réglages', exact: true }).click()
  await expect(page.getByRole('dialog', { name: 'Réglages' })).toBeVisible()
  await expect(page.locator('.variable-lab')).toHaveAttribute('aria-hidden', 'true')
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.getByLabel('Taille du texte').selectOption('very-large')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Réglages', exact: true })).toBeFocused()

  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Ouvrir le Laboratoire de PIX' })).toBeFocused()

  await page.getByRole('button', { name: 'Ouvrir le Laboratoire de PIX' }).click()
  await expect(page.getByRole('dialog', { name: 'Aide PIX à mémoriser' })).toBeVisible()
  await capture(page, testInfo, 'lab-very-large-reading')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Ouvrir le Laboratoire de PIX' })).toBeFocused()
})
