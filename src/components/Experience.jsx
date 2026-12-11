import { MapPin, CalendarDays } from 'lucide-react'
import { Section, Reveal } from './ui'
import { experience } from '../data/portfolioData'

export default function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="Internships where I put my learning into practice.">
      <ol className="relative mx-auto max-w-3xl border-l border-line pl-8">
        {experience.map((e, n) => (
          <li key={e.org} className="mb-10 last:mb-0">
            <span aria-hidden className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full border-2 border-ink bg-gradient-to-br from-blue-400 to-violet-500" />
            <Reveal delay={n * 100}>
              <div className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">{e.org}</h3>
                    <p className="text-sm font-medium text-violet-300">{e.role}</p>
                  </div>
                  <div className="space-y-1 text-right text-xs text-slate-400">
                    <p className="flex items-center justify-end gap-1.5"><CalendarDays size={13} /> {e.date}</p>
                    <p className="flex items-center justify-end gap-1.5"><MapPin size={13} /> {e.location}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">{e.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{e.tags.map((t) => <li key={t} className="badge">{t}</li>)}</ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
