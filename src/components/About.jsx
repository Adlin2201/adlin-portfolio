import { Section, Reveal } from './ui'
import { aboutParagraphs, stats } from '../data/portfolioData'

export default function About() {
  return (
    <Section id="about" title="About Me" subtitle="A little introduction about who I am.">
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <Reveal className="space-y-4 leading-relaxed text-slate-400">
          {aboutParagraphs.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {stats.map(({ value, label, icon: Icon }, n) => (
            <Reveal key={label} delay={n * 80}>
              <div className="card h-full p-5">
                <Icon className="mb-3 text-violet-400" size={22} />
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="mt-1 text-sm text-slate-400">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
