import assert from 'node:assert/strict'
import test from 'node:test'
import { spawnSync } from 'node:child_process'
import { buildContactLinks } from '../lib/contact.ts'

const configured = {
  phone: '+1 (202) 555-0123', email: 'contact@example.org',
  instagram: '@example_studio', address: 'Örnek Mahallesi No: 5, İstanbul',
}

test('normalizes international numbers for telephone and WhatsApp', () => {
  const { links, errors } = buildContactLinks(configured)
  assert.deepEqual(errors, [])
  assert.equal(links.phone, 'tel:+12025550123')
  const whatsapp = new URL(links.whatsapp)
  assert.equal(whatsapp.hostname, 'wa.me')
  assert.equal(whatsapp.pathname, '/12025550123')
  assert.equal(whatsapp.searchParams.get('text'), 'Merhaba, yapı projesi için teklif almak istiyorum.')
  assert.equal(buildContactLinks({ ...configured, phone: '0012025550123' }).links.phone, links.phone)
})

test('map query contains only the address, including Turkish characters', () => {
  const { links } = buildContactLinks(configured)
  assert.equal(new URL(links.map).searchParams.get('q'), configured.address)
  assert.equal(links.instagram, 'https://www.instagram.com/example_studio/')
  assert.equal(decodeURIComponent(links.email), 'mailto:contact@example.org')
})

test('absent destinations fall back to the existing contact page', () => {
  const { links, errors } = buildContactLinks({})
  assert.equal(errors.length, 3)
  assert.ok(Object.values(links).every(link => link === '/iletisim'))
})

test('invalid destinations cannot produce external links', () => {
  for (const phone of ['[numara]', '05321234567', '+1 202 555 0123 ext 4', '+123', '+1234567890123456', 'javascript:alert(1)']) {
    const result = buildContactLinks({ ...configured, phone })
    assert.equal(result.links.phone, '/iletisim', phone)
    assert.equal(result.links.whatsapp, '/iletisim', phone)
    assert.equal(result.errors.length, 1)
  }
  const result = buildContactLinks({ ...configured, email: 'bad\n@example.org', instagram: '../evil?x=1', address: '[adres], [şehir]' })
  assert.equal(result.errors.length, 3)
  assert.equal(result.links.email, '/iletisim')
  assert.equal(result.links.instagram, '/iletisim')
  assert.equal(result.links.map, '/iletisim')
  assert.equal(result.links.phone, 'tel:+12025550123')
})

test('email query characters are encoded as part of the address', () => {
  const { links } = buildContactLinks({ ...configured, email: 'office+build@example.org' })
  assert.equal(links.email, 'mailto:office%2Bbuild%40example.org')
})

test('address can be deferred without blocking the configured channels', () => {
  const { links, errors } = buildContactLinks({ ...configured, address: '' })
  assert.deepEqual(errors, [])
  assert.equal(links.map, '/iletisim')
  assert.equal(links.phone, 'tel:+12025550123')
})

test('release check rejects missing channels and accepts configured channels without a map', () => {
  const env = { ...process.env }
  for (const key of Object.keys(env)) if (key.startsWith('NEXT_PUBLIC_CONTACT_')) delete env[key]
  const missing = spawnSync(process.execPath, ['scripts/check-release.mjs'], { env, encoding: 'utf8' })
  assert.equal(missing.status, 1)
  assert.match(missing.stderr, /NEXT_PUBLIC_CONTACT_PHONE/)
  const ready = spawnSync(process.execPath, ['scripts/check-release.mjs'], {
    env: { ...env, NEXT_PUBLIC_CONTACT_PHONE: configured.phone, NEXT_PUBLIC_CONTACT_EMAIL: configured.email, NEXT_PUBLIC_CONTACT_INSTAGRAM: configured.instagram },
    encoding: 'utf8',
  })
  assert.equal(ready.status, 0, ready.stderr)
})
