'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { contact } from '@/lib/contact'

const links = [{ href: '/', label: 'Ana sayfa' }, { href: '/projeler', label: 'Projeler' }, { href: '/kurumsal', label: 'Kurumsal' }, { href: '/iletisim', label: 'İletişim' }]
const whatsapp = contact.links.whatsapp

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return <><a className="skip-link" href="#main-content">İçeriğe geç</a><header className="site-header"><Link href="/" className="wordmark"><span>ADAKAN YAPI</span><small>Mimarlık ve İnşaat</small></Link><nav aria-label="Ana menü" className="main-nav">{links.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined}>{link.label}</Link>)}</nav><a className="header-cta" href={whatsapp} target="_blank" rel="noreferrer">Teklif iste <span aria-hidden="true">↗</span></a></header><div id="main-content">{children}</div><footer className="site-footer"><Link href="/" className="wordmark footer-mark"><span>ADAKAN YAPI</span><small>Mimarlık ve İnşaat</small></Link><p>Önce zemin, sonra yapı.</p><div className="footer-links"><Link href="/projeler">Projeler</Link><Link href="/kurumsal">Kurumsal</Link><Link href="/iletisim">İletişim</Link></div><small className="copyright">© [yıl] Adakan Yapı · Tasarım: Adakan Software</small></footer><div className="mobile-contact" aria-label="Hızlı iletişim"><a href={contact.links.phone}>Ara</a><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></div></>
}
