import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/data/projects'
import { ProjectDrawing } from '@/components/site/project-drawing'
import { ProjectSign } from '@/components/site/project-sign'
import { StageStrip } from '@/components/site/stage-strip'

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }
export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = projects.findIndex((item) => item.slug === slug)
  if (index < 0) notFound()
  const project = projects[index]
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  return <main className="page-main detail-page"><div className="breadcrumb"><Link href="/projeler">Projeler</Link><span>/</span><span>{project.title}</span></div><div className="detail-layout"><aside className="detail-sidebar"><ProjectSign project={project}/><Link className="button button-yellow detail-cta" href="/iletisim">Teklif iste <span>↗</span></Link></aside><article className="detail-content"><ProjectDrawing project={project} className="detail-drawing"/><div className="detail-copy"><p className="eyebrow">{project.type} / PROJE TANIMI</p><h1>{project.title}</h1><p>{project.description}</p></div><div className="detail-progress"><p className="eyebrow">İŞ AŞAMASI</p><StageStrip current={project.stage} large/></div><nav className="project-pagination" aria-label="Diğer projeler"><Link href={`/projeler/${previous.slug}`}><span>ÖNCEKİ PROJE</span><strong>← {previous.title}</strong></Link><Link href={`/projeler/${next.slug}`}><span>SONRAKİ PROJE</span><strong>{next.title} →</strong></Link></nav></article></div></main>
}
