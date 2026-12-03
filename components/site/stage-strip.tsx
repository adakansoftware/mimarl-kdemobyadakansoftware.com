import { method } from '@/content/method'

export function StageStrip({ current, large = false }: { current: string; large?: boolean }) {
  const currentIndex = method.findIndex((step) => step.title === current || (current === 'Etüt' && step.title === 'Etüt ve proje'))
  return (
    <ol className={`stage-strip ${large ? 'stage-strip-large' : ''}`} aria-label={`Mevcut aşama: ${current}`}>
      {method.map((step, index) => (
        <li className={index === currentIndex ? 'is-current' : index < currentIndex ? 'is-complete' : ''} key={step.title}>
          <span className="stage-mark" aria-hidden="true">{index < currentIndex ? '✓' : `0${index + 1}`}</span>
          <span>{step.title}</span>
        </li>
      ))}
    </ol>
  )
}
