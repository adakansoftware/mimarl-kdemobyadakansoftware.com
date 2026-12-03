import Image from 'next/image'
import type { ReactNode } from 'react'
import type { Project } from '@/data/projects'

const plan = <><path d="M115 78H665V398H115zM290 78v320m190-320v320M115 185h550M115 292h550"/><path d="M107 70h16v16h-16zM282 70h16v16h-16zM472 70h16v16h-16zM657 70h16v16h-16zM107 177h16v16h-16zM282 177h16v16h-16zM472 177h16v16h-16zM657 177h16v16h-16zM107 284h16v16h-16zM282 284h16v16h-16zM472 284h16v16h-16zM657 284h16v16h-16zM107 390h16v16h-16zM282 390h16v16h-16zM472 390h16v16h-16zM657 390h16v16h-16z"/><path d="M115 55V40m175 15V40m190 15V40m185 15V40M95 78H72m23 107H72m23 107H72m23 106H72"/><path d="M115 46H665M82 78V398"/><text x="197" y="38">5.50</text><text x="377" y="38">6.00</text><text x="558" y="38">5.80</text><text x="48" y="143">3.60</text><text x="48" y="250">3.60</text><text x="48" y="357">3.60</text></>
const facade = <><path d="M95 390h590M125 390V115l265-62 265 62v275M125 115h530M125 210h530M125 300h530"/><path d="M165 130h55v62h-55zm112 0h55v62h-55zm112 0h55v62h-55zm112 0h55v62h-55zm-336 96h55v62h-55zm112 0h55v62h-55zm112 0h55v62h-55zm112 0h55v62h-55zM376 315h88v75h-88z"/><path d="M92 390V115m593 275V115M125 402h530"/><text x="345" y="432">CEPHE GÖRÜNÜŞÜ</text><text x="335" y="27">+12.40</text></>
const section = <><path d="M90 370h610M90 395h610M130 365V155h210v210m0 0V115h250v250m0 0V180h100v185"/><path d="M130 155h210m0-40h250m0 0 65 65h35M130 365h210m0-8h250m0 8h100"/><path d="M95 390l18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18m0 23 18-18"/><path d="M120 120l12 6-12 6 12 6m196-18 12 6-12 6 12 6"/><text x="150" y="145">BETONARME DÖŞEME</text><text x="115" y="428">ZEMİN KESİTİ</text><text x="620" y="350">±0.00</text></>
const renewal = <><path d="M105 370h590M105 395h590M150 365V105h490v260M150 150h490M150 250h490M150 365h490"/><path d="M180 170h95v55h-95zm140 0h95v55h-95zm140 0h95v55h-95zm-280 110h95v55h-95zm140 0h95v55h-95zm140 0h95v55h-95z"/><path d="M125 95l15 9-15 9m0 8 15 9-15 9m0 8 15 9-15 9M655 95l-15 9 15 9m0 8-15 9 15 9m0 8-15 9 15 9" strokeDasharray="5 5"/><path d="M135 150h15m490 0h15M135 250h15m490 0h15"/><text x="160" y="130">MEVCUT DUVAR</text><text x="495" y="130">YENİ KATMAN</text><text x="270" y="430">KORUMA + YENİLEME KESİTİ</text></>

const projectDetails: Record<string, ReactNode> = {
  'avlu-evi': <><path d="M310 170h150v135H310zM330 190h110v95H330z" strokeDasharray="7 5"/><path d="M385 150v20m0 135v22m-95-88h20m150 0h20"/><circle cx="385" cy="237" r="9"/></>,
  'egim-evi': <><path d="M370 85l42 26-42 25 42 26-42 26 42 26-42 26 42 26-42 26 42 26-42 26" strokeDasharray="8 5"/><path d="M390 110h150M390 205h150M390 300h150M540 110v95m0 0v95"/></>,
  'terasli-ev': <><path d="M95 195h190v-24h105v24h185v-24h105M95 290h115v-24h140v24h130v-24h200v24h-90"/><path d="M285 165v31m205-31v31m-110 69v29m140-29v29" strokeDasharray="6 4"/></>,
  'cadde-dukkani': <><path d="M155 192h470v105H155zM155 192l35-42h400l35 42M190 207v75m400-75v75M390 192v105"/><path d="M210 212h150v62H210zM420 212h150v62H420z" strokeDasharray="7 5"/></>,
  'islik-yapisi': <><path d="M130 105v-32l75 32V73l75 32V73l75 32V73l75 32V73l75 32V73l75 32M130 105h520v15H130z"/><path d="M160 170h80v145h-80zm105 0h80v145h-80zm105 0h80v145h-80zm105 0h80v145h-80z" strokeDasharray="7 5"/><path d="M210 120v34m145-34v34m145-34v34"/></>,
  'uretim-deposu': <><path d="M115 110h550M135 110l40 45 40-45 40 45 40-45 40 45 40-45 40 45 40-45 40 45 40-45 40 45 40-45"/><path d="M155 155v205m135-205v205m135-205v205m135-205v205m105-205v205M130 205h500m-500 95h500" strokeDasharray="10 5"/></>,
  'eski-ev-yenileme': <><path d="M195 170h115v180H195zm325 0h95v180h-95" strokeDasharray="8 6"/><path d="M310 165v190m210-190v190M175 155h140m190 0h130"/><path d="M195 260h115m210 0h95" strokeDasharray="3 6"/></>,
  'avlu-yapisi-restorasyon': <><path d="M240 165h310v190H240zM270 195h250v130H270z" strokeDasharray="8 4"/><path d="M385 135v30m0 190v28m-175-123h30m310 0h30M240 165l30 30m250 130 30 30m0-190-30 30m-250 130-30 30"/><path d="M355 220h60v80h-60z"/></>,
}

export function ProjectDrawing({ project, className = '' }: { project: Project; className?: string }) {
  const drawing = project.drawing === 'plan' ? plan : project.drawing === 'facade' ? facade : project.drawing === 'renewal' ? renewal : section
  const caption = project.drawing === 'plan' ? 'AKS PLANI' : project.drawing === 'facade' ? 'CEPHE GÖRÜNÜŞÜ' : project.drawing === 'renewal' ? 'YENİLEME KESİTİ' : 'KESİT A—A'
  return (
    <div className={`drawing ${className}`} role="img" aria-label={project.photos[0] ? `${project.title} — yapı fotoğrafı` : `${project.title} — ${caption}, teknik çizim`}>
      {project.photos[0] ? <Image src={project.photos[0]} alt={`${project.title} yapı fotoğrafı`} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 60vw" className="drawing-photo" /> : <svg viewBox="0 0 780 480" aria-hidden="true" className="drawing-svg">
        <defs><pattern id={`concrete-${project.slug}`} width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0" stroke="currentColor" strokeOpacity=".22" strokeWidth=".7"/></pattern><pattern id={`soil-${project.slug}`} width="13" height="10" patternUnits="userSpaceOnUse"><path d="M0 8q3-4 6 0t7 0" fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth=".7"/></pattern></defs>
        <rect width="780" height="480" fill="var(--ink)"/><g className="drawing-lines" fill="none" stroke="currentColor" strokeWidth="1.15">{drawing}{projectDetails[project.slug]}</g>
        {project.drawing === 'section' || project.drawing === 'renewal' ? <><path d="M90 370H700v25H90z" fill={`url(#soil-${project.slug})`} stroke="none"/><path d="M90 350H700v20H90z" fill={`url(#concrete-${project.slug})`} stroke="none"/></> : null}
        <g className="drawing-datum"><circle cx="115" cy="22" r="13"/><circle cx="290" cy="22" r="13"/><circle cx="480" cy="22" r="13"/><circle cx="665" cy="22" r="13"/><text x="111" y="26">A</text><text x="286" y="26">B</text><text x="476" y="26">C</text><text x="661" y="26">D</text><circle cx="42" cy="78" r="13"/><circle cx="42" cy="185" r="13"/><circle cx="42" cy="292" r="13"/><circle cx="42" cy="398" r="13"/><text x="38" y="82">1</text><text x="38" y="189">2</text><text x="38" y="296">3</text><text x="38" y="402">4</text></g>
        <text className="drawing-title" x="32" y="458">{caption}</text><text className="drawing-scale" x="680" y="458">1:100</text>
      </svg>}
    </div>
  )
}
