import { expect, test } from '@playwright/test'

test('mobile navigation opens, supports Escape and closes after navigation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Mobile navigation only')
  await page.goto('/')
  const button = page.getByRole('button', { name: 'Menüyü aç' })
  await expect(button).toBeVisible()
  await button.click()
  const navigation = page.getByRole('navigation', { name: 'Ana menü' })
  await expect(navigation).toBeVisible()
  await expect(page.getByRole('button', { name: 'Menüyü kapat' })).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(navigation).toBeHidden()
  await expect(button).toBeFocused()
  await button.press('Enter')
  await page.keyboard.press('Tab')
  await expect(navigation.getByRole('link', { name: 'Ana sayfa' })).toBeFocused()
  await expect(page).toHaveScreenshot('mobile-menu-open.png', { animations: 'disabled', maxDiffPixels: 0 })
  await navigation.getByRole('link', { name: 'Kurumsal' }).click()
  await expect(page).toHaveURL(/\/kurumsal$/)
  await expect(navigation).toBeHidden()
  await expect(button).toHaveAttribute('aria-expanded', 'false')
})

test('dark sections keep readable foreground contrast', async ({ page }) => {
  const contrast = async (selector: string, backgroundSelector: string) => page.locator(selector).first().evaluate((element, backgroundSelector) => {
    const background = document.querySelector(backgroundSelector)!
    const luminance = (color: string) => {
      const channels = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(value => {
        const channel = value / 255
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
      })
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
    }
    const foreground = luminance(getComputedStyle(element).color)
    const back = luminance(getComputedStyle(background).backgroundColor)
    return (Math.max(foreground, back) + 0.05) / (Math.min(foreground, back) + 0.05)
  }, backgroundSelector)
  await page.goto('/kurumsal')
  expect(await contrast('.company-services h2', '.company-services')).toBeGreaterThanOrEqual(3)
  expect(await contrast('.company-services h3', '.company-services')).toBeGreaterThanOrEqual(3)
  await page.goto('/')
  expect(await contrast('.method-section .is-current', '.method-section')).toBeGreaterThanOrEqual(4.5)
  expect(await contrast('.method-section .section-lede', '.method-section')).toBeGreaterThanOrEqual(4.5)
})

test('public pages have no unfinished placeholder copy', async ({ page }) => {
  for (const path of ['/', '/iletisim', '/kurumsal', '/projeler/avlu-evi']) {
    await page.goto(path)
    await expect(page.locator('body')).not.toContainText(/\[(numara|e-posta|instagram|adres|şehir|saat|isim|unvan|yıl|alan|yapı sahibi|ruhsat tarihi)\]/)
  }
})

test('small-screen header and contact information do not overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('/iletisim')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  await expect(page.locator('.header-cta')).toBeInViewport()
  await expect(page.getByRole('button', { name: 'Menüyü aç' })).toBeInViewport()
})
