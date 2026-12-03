import { expect, test } from '@playwright/test'

const routes = ['/', '/kurumsal', '/iletisim', '/projeler',
  '/projeler/avlu-evi', '/projeler/egim-evi', '/projeler/terasli-ev',
  '/projeler/cadde-dukkani', '/projeler/islik-yapisi', '/projeler/uretim-deposu',
  '/projeler/eski-ev-yenileme', '/projeler/avlu-yapisi-restorasyon']

for (const path of routes) {
  test(`unchanged appearance: ${path}`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.route('**/_vercel/**', route => route.abort())
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await page.evaluate(() => document.fonts.ready)
    await expect(page).toHaveScreenshot(`${path.replaceAll('/', '-') || 'home'}.png`, {
      fullPage: true, animations: 'disabled', maxDiffPixels: 0,
    })
    expect(errors).toEqual([])
  })
}

test('project filters and detail pagination work', async ({ page }) => {
  await page.goto('/projeler')
  await expect(page.locator('.project-card')).toHaveCount(8)
  for (const [filter, count] of [['Konut', 3], ['Ticari', 2], ['Endüstriyel', 1], ['Yenileme', 2], ['Tümü', 8]] as const) {
    await page.getByRole('button', { name: filter, exact: true }).click()
    await expect(page.locator('.project-card')).toHaveCount(count)
    await expect(page.getByRole('button', { name: filter, exact: true })).toHaveAttribute('aria-pressed', 'true')
  }
  await page.getByRole('link', { name: 'Avlu Evi detayını aç', exact: true }).click()
  await expect(page.locator('h1')).toHaveText('Avlu Evi')
  await page.locator('.project-pagination a').last().click()
  await expect(page.locator('h1')).toHaveText('Eğim Evi')
})

test('unknown project returns 404', async ({ page }) => {
  const response = await page.goto('/projeler/olmayan-proje')
  expect(response?.status()).toBe(404)
})
