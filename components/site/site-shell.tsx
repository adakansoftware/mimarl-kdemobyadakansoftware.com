'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { contact } from '@/lib/contact'

const links = [{ href: '/', label: 'Ana sayfa' }, { href: '/projeler', label: 'Projeler' }, { href: '/kurumsal', label: 'Kurumsal' }, { href: '/iletisim', label: 'İletişim' }]
const whatsapp = contact.links.whatsapp

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [openedPath, setOpenedPath] = useState<string | null>(null)
  const menuOpen = openedPath === pathname
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpenedPath(null)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenedPath(null)
        toggle.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [menuOpen])

  return <>
    <a className="skip-link" href="#main-content">İçeriğe geç</a>
    <header className="site-header" ref={header}>
      <Link href="/" className="wordmark" onClick={() => setOpenedPath(null)}><span>ADAKAN YAPI</span><small>Mimarlık ve İnşaat</small></Link>
      <button ref={toggle} type="button" className="menu-toggle" aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setOpenedPath(menuOpen ? null : pathname)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={menuOpen ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} /></svg>
      </button>
      <nav id="main-navigation" aria-label="Ana menü" className="main-nav" data-open={menuOpen}>
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpenedPath(null)} aria-current={pathname === link.href ? 'page' : link.href !== '/' && pathname.startsWith(`${link.href}/`) ? 'location' : undefined}>{link.label}</Link>)}
      </nav>
      <a className="header-cta" href={whatsapp} target="_blank" rel="noreferrer">Teklif iste <span aria-hidden="true">↗</span></a>

    </header>
    <div id="main-content" tabIndex={-1}>{children}</div>
    <footer className="site-footer">
      <Link href="/" className="wordmark footer-mark"><span>ADAKAN YAPI</span><small>Mimarlık ve İnşaat</small></Link>
      <p>Önce zemin, sonra yapı.</p>
      <div className="footer-links"><Link href="/projeler">Projeler</Link><Link href="/kurumsal">Kurumsal</Link><Link href="/iletisim">İletişim</Link></div>
      <small className="copyright">© {new Date().getFullYear()} Adakan Yapı · Tasarım: Adakan Software</small>
    </footer>
    <div className="mobile-contact" aria-label="Hızlı iletişim"><a href={contact.links.phone}>Ara</a><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></div>
  </>
}
