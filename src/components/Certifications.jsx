import { Section, Reveal } from './ui'
import { certifications } from '../data/portfolioData'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications & Achievements">
      <div className="grid gap-5 md:grid-cols-3">
        {certifications.map(({ title, issuer, icon: Icon }, n) => (
          <Reveal key={title} delay={n * 80}>
            <div className="card h-full p-6 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-violet-300"><Icon size={26} /></span>
              <h3 className="mt-4 font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm text-slate-400">{issuer}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
