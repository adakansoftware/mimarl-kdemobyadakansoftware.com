import { contact } from '@/lib/contact'

const phone = contact.links.phone.startsWith('tel:') ? contact.links.phone.slice(4) : ''

export const site = {
  name: 'Adakan Yapı',
  descriptor: 'Mimarlık ve İnşaat',
  headline: 'ÖNCE ZEMİN.\nSONRA YAPI.',
  intro: 'Mimari projeden uygulamaya, her aşamada aynı çizgide ve aynı dikkatle.',
  phoneDisplay: /^\+90\d{10}$/.test(phone) ? phone.replace(/^(\+90)(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5') : phone || 'Telefonla görüşün',
  email: contact.links.email.startsWith('mailto:') ? decodeURIComponent(contact.links.email.slice(7)) : 'E-posta ile yazın',
  instagram: contact.links.instagram.startsWith('https://') ? `@${new URL(contact.links.instagram).pathname.split('/')[1]}` : 'Instagram profilimiz',
  address: contact.links.map.startsWith('https://') ? new URL(contact.links.map).searchParams.get('q') : '',
}

