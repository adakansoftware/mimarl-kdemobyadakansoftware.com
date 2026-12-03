type ContactInput = {
  phone?: string
  email?: string
  instagram?: string
  address?: string
}

const fallback = '/iletisim'
const message = 'Merhaba, yapı projesi için teklif almak istiyorum.'

export function buildContactLinks(input: ContactInput) {
  const errors: string[] = []
  const links = { phone: fallback, whatsapp: fallback, email: fallback, instagram: fallback, map: fallback }
  const phone = input.phone?.trim() ?? ''
  const digits = phone.replace(/[ ()-]/g, '').replace(/^\+|^00/, '')

  if (/^\+?[\d ()-]+$/.test(phone) && /^[1-9]\d{7,14}$/.test(digits)) {
    links.phone = `tel:+${digits}`
    links.whatsapp = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
  } else {
    errors.push('NEXT_PUBLIC_CONTACT_PHONE: country-code phone number required (8–15 digits).')
  }

  const email = input.email?.trim() ?? ''
  if (/^[^\s@<>\[\]]+@[^\s@<>\[\]]+\.[^\s@<>\[\]]+$/.test(email)) {
    links.email = `mailto:${encodeURIComponent(email)}`
  } else {
    errors.push('NEXT_PUBLIC_CONTACT_EMAIL: valid email address required.')
  }

  const instagram = (input.instagram?.trim() ?? '').replace(/^@/, '')
  if (/^[a-zA-Z0-9_](?:[a-zA-Z0-9_.]{0,28}[a-zA-Z0-9_])?$/.test(instagram) && !instagram.includes('..')) {
    links.instagram = `https://www.instagram.com/${instagram}/`
  } else {
    errors.push('NEXT_PUBLIC_CONTACT_INSTAGRAM: Instagram username required, not a URL.')
  }

  const address = input.address?.trim() ?? ''
  if (address && !/[\[\]\u0000-\u001f\u007f]/.test(address)) {
    links.map = `https://maps.google.com/?q=${encodeURIComponent(address)}`
  } else if (address) {
    errors.push('NEXT_PUBLIC_CONTACT_ADDRESS: use a real street address or leave empty to defer the map.')
  }

  return { links, errors }
}

// Direct property access is required for Next.js to inline public build-time settings.
export const contact = buildContactLinks({
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  instagram: process.env.NEXT_PUBLIC_CONTACT_INSTAGRAM,
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS,
})
