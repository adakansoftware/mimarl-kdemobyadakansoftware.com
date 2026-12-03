import Link from 'next/link'
import { site } from '@/content/site'
import { contact } from '@/lib/contact'
import { services } from '@/content/services'
import { method } from '@/content/method'
import { ProjectGallery } from '@/components/site/project-gallery'
import { StageStrip } from '@/components/site/stage-strip'

const wa = contact.links.whatsapp
export default function HomePage() {
  return <main>
    <section className="hero"><div className="hero-grid" aria-hidden="true"><svg viewBox="0 0 500 560"><g fill="none" stroke="currentColor"><path d="M40 70h390v400H40zM170 70v400m130-400v400M40 200h390M40 335h390"/><path d="M40 55v-20m130 20v-20m130 20v-20m130 20v-20M25 70H8m17 130H8m17 135H8m17 135H8"/><path d="M75 105h60v60H75zm130 0h60v60h-60zm130 0h60v60h-60zM75 235h60v60H75zm130 0h60v60h-60zm130 0h60v60h-60z"/></g></svg></div><div className="hero-content"><p className="eyebrow"><span className="status-dot"/> MİMARLIK VE İNŞAAT</p><h1>ÖNCE ZEMİN.<br/><span>SONRA YAPI.</span></h1><p className="hero-intro">{site.intro}</p><div className="hero-actions"><a className="button button-yellow" href={wa} target="_blank" rel="noreferrer">Teklif iste <span>↗</span></a><Link className="button button-outline" href="/projeler">Projeleri gör <span>↓</span></Link></div></div><div className="hero-foot"><span>01 — TASARIMDAN UYGULAMAYA</span><span>ADAKAN YAPI / TASARIM + UYGULAMA</span></div></section>
    <section className="section section-concrete services-section"><div className="section-head"><div><p className="eyebrow dark-eyebrow">NE YAPIYORUZ</p><h2>İŞİN HER<br/>AŞAMASINDA.</h2></div><p className="section-lede">Proje, izin ve uygulama süreçlerini aynı bütünün parçaları olarak ele alıyoruz.</p></div><ol className="service-list">{services.map((service, index) => <li key={service}><span className="service-number">0{index + 1}</span><span>{service}</span><span aria-hidden="true">↗</span></li>)}</ol></section>
    <section className="section projects-section"><div className="section-head"><div><p className="eyebrow">SAHADAN</p><h2>PROJELER</h2></div><Link className="text-link" href="/projeler">Tüm projeler <span>↗</span></Link></div><ProjectGallery featured/></section>
    <section className="section method-section"><div className="section-head"><div><p className="eyebrow">İŞ YÖNTEMİ</p><h2>ADIM ADIM.<br/>AYNI ÇİZGİDE.</h2></div><p className="section-lede">Her iş, zeminden başlayarak kendi koşulları içinde planlanır.</p></div><StageStrip current="Etüt ve proje" large/><div className="method-detail-grid">{method.map((step, index) => <article key={step.title}><p className="mono-label">0{index + 1} / SÜREÇ</p><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>
    <section className="contact-band"><div><p className="eyebrow dark-eyebrow">BİR YAPI FİKRİNİZ Mİ VAR?</p><h2>ÖNCE<br/>KONUŞALIM.</h2></div><a className="button button-dark" href={wa} target="_blank" rel="noreferrer">WhatsApp ile teklif iste <span>↗</span></a></section>
  </main>
}
