import { Section, Reveal } from './ui'
import { skillCategories } from '../data/portfolioData'

export default function Skills() {
  return (
    <Section id="skills" title="My Technical Skills" subtitle="Technologies and tools I work with.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map(({ title, icon: Icon, items }, n) => (
          <Reveal key={title} delay={(n % 3) * 80}>
            <div className="card h-full p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-violet-300"><Icon size={20} /></span>
                <h3 className="font-semibold text-white">{title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((s) => <li key={s} className="badge transition hover:border-violet-400/50 hover:text-white">{s}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
