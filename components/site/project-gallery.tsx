'use client'

import { useState } from 'react'
import { projects } from '@/data/projects'
import { ProjectDrawing } from './project-drawing'
import { ProjectSign } from './project-sign'

const filters = ['Tümü', 'Konut', 'Ticari', 'Endüstriyel', 'Yenileme']
export function ProjectGallery({ featured = false }: { featured?: boolean }) {
  const [active, setActive] = useState('Tümü')
  const filtered = projects.filter((project) => active === 'Tümü' || project.type === active)
  const visible = featured ? projects.slice(0, 4) : filtered
  return <><div className="project-grid-tools"><p>{featured ? 'Seçilmiş işler' : 'Yapı türüne göre inceleyin'}</p>{!featured && <div className="filter-list" role="group" aria-label="Proje türü filtresi">{filters.map((filter) => <button type="button" key={filter} aria-pressed={active === filter} onClick={() => setActive(filter)}>{filter}</button>)}</div>}</div><div className="project-grid">{visible.map((project) => <article className="project-card" key={project.slug}><a href={`/projeler/${project.slug}`} className="drawing-link" aria-label={`${project.title} detayını aç`}><ProjectDrawing project={project}/></a><ProjectSign project={project}/></article>)}</div></>
}
