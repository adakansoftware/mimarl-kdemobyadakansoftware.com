import Link from 'next/link'
import type { Project } from '@/data/projects'
import { StageStrip } from './stage-strip'

export function ProjectSign({ project }: { project: Project }) {
  return (
    <article className="project-sign">
      <Link className="sign-heading" href={`/projeler/${project.slug}`} aria-label={`${project.title} proje detayına git`}>
        <span className="sign-class">{project.type} <span> / {project.stage}</span></span>
        <h3>{project.title}</h3><span className="sign-arrow" aria-hidden="true">↗</span>
      </Link>
      <dl className="sign-table">
        <div className="sign-row"><dt>Yapı sahibi</dt><dd>{project.owner}</dd></div>
        <div className="sign-row"><dt>Ruhsat tarihi</dt><dd>{project.permit}</dd></div>
        <div className="sign-row sign-split"><div><dt>Alan</dt><dd>{project.area}</dd></div><div><dt>Yıl</dt><dd>{project.year}</dd></div></div>
        <div className="sign-stage"><dt>Aşama</dt><dd><StageStrip current={project.stage} /></dd></div>
      </dl>
      <span className="screw screw-one"/><span className="screw screw-two"/><span className="screw screw-three"/><span className="screw screw-four"/>
    </article>
  )
}
