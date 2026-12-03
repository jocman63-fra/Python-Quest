import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('opens the development-only solutions catalogue with six exercises and readable layout', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('./?qa=lab-solutions')

  await expect(page.getByRole('heading', { name: 'SOLUTIONS ET CONTRÔLE PÉDAGOGIQUE' })).toBeVisible()
  await expect(page.getByTestId('lab-solution-card')).toHaveCount(6)
  await expect(page.getByRole('button', { name: 'TOUT AFFICHER', exact: true })).toBeVisible()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

  await page.setViewportSize({ width: 320, height: 700 })
  const widths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }))
  expect(widths.document).toBeLessThanOrEqual(widths.viewport)
})

test('does not expose or request the QA page in a production build', async ({ page }) => {
  test.skip(process.env.PLAYWRIGHT_PRODUCTION_QA_CHECK !== '1', 'Run against the production preview only.')

  const requestedUrls: string[] = []
  page.on('request', (request) => requestedUrls.push(request.url()))
  await page.goto('./?qa=lab-solutions')

  await expect(page.getByRole('heading', { name: 'SOLUTIONS ET CONTRÔLE PÉDAGOGIQUE' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Ouvrir le Laboratoire de PIX' })).toBeVisible()
  expect(requestedUrls.some((url) => /labSolutions|LabSolutionsPage/u.test(url))).toBe(false)
})
