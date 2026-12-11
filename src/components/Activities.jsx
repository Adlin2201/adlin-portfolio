import { Section, Reveal } from './ui'
import { activities } from '../data/portfolioData'

export default function Activities() {
  return (
    <Section id="beyond" title="Beyond Academics" subtitle="Leadership, teamwork, and time away from the keyboard.">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {activities.map(({ title, icon: Icon }, n) => (
          <Reveal key={title} delay={n * 70}>
            <div className="card flex h-full flex-col items-center gap-3 p-5 text-center">
              <Icon size={24} className="text-violet-300" />
              <p className="text-sm font-medium text-white">{title}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
