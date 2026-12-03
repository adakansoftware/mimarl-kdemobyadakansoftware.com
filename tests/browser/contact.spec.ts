import { expect, test } from '@playwright/test'

test('contact links never emit placeholder destinations', async ({ page }) => {
  await page.goto('/iletisim')
  for (const link of await page.locator('a[href]').all()) {
    const href = await link.getAttribute('href')
    expect(decodeURIComponent(href ?? '')).not.toMatch(/\[(numara|e-posta|instagram|adres|şehir|saat)\]/)
  }
})

test('configured contact channels reach the intended destinations', async ({ page }) => {
  await page.goto('/iletisim')
  const rows = page.locator('.contact-line')
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.replace(/[ ()+-]/g, '').replace(/^00/, '')
  if (phone) {
    await expect(rows.nth(0)).toHaveAttribute('href', `tel:+${phone}`)
    const whatsapp = new URL((await rows.nth(1).getAttribute('href'))!)
    expect(whatsapp.origin).toBe('https://wa.me')
    expect(whatsapp.pathname).toBe(`/${phone}`)
    expect(whatsapp.searchParams.get('text')).toBe('Merhaba, yapı projesi için teklif almak istiyorum.')
    await expect(page.locator('.header-cta')).toHaveAttribute('href', whatsapp.href)
    await expect(page.locator('.mobile-contact a').first()).toHaveAttribute('href', `tel:+${phone}`)
  } else {
    await expect(rows.nth(0)).toHaveAttribute('href', '/iletisim')
    await expect(rows.nth(1)).toHaveAttribute('href', '/iletisim')
  }
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL
  await expect(rows.nth(2)).toHaveAttribute('href', email ? `mailto:${encodeURIComponent(email)}` : '/iletisim')
  const instagram = process.env.NEXT_PUBLIC_CONTACT_INSTAGRAM?.replace(/^@/, '')
  await expect(rows.nth(3)).toHaveAttribute('href', instagram ? `https://www.instagram.com/${instagram}/` : '/iletisim')
  const address = process.env.NEXT_PUBLIC_CONTACT_ADDRESS
  if (address) {
    await expect(page.getByRole('link', { name: 'Haritada aç' })).toHaveAttribute('href', `https://maps.google.com/?q=${encodeURIComponent(address)}`)
  } else {
    await expect(page.getByRole('link', { name: 'Haritada aç' })).toHaveCount(0)
  }
})
