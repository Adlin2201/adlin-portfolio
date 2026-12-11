import { GraduationCap, School } from 'lucide-react'
import { Section, Reveal } from './ui'
import { education } from '../data/portfolioData'

export default function Education() {
  const [college, ...rest] = education
  return (
    <Section id="education" title="Education" subtitle="Where I've studied.">
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal className="lg:row-span-2">
          <div className="card h-full border-violet-400/30 bg-gradient-to-br from-blue-500/10 to-violet-500/10 p-8">
            <GraduationCap size={30} className="text-violet-300" />
            <h3 className="mt-4 text-xl font-bold text-white">{college.school}</h3>
            <p className="text-sm text-slate-400">{college.place}</p>
            <p className="mt-4 font-medium text-slate-200">{college.qualification}</p>
            <p className="text-sm text-slate-400">{college.period}</p>
            <p className="mt-6 bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-4xl font-extrabold text-transparent">{college.result}</p>
          </div>
        </Reveal>
        {rest.map((e, n) => (
          <Reveal key={e.qualification} delay={(n + 1) * 80}>
            <div className="card h-full p-6">
              <div className="flex items-start gap-4">
                <School size={22} className="mt-1 shrink-0 text-violet-300" />
                <div>
                  <h3 className="font-semibold text-white">{e.school}</h3>
                  <p className="text-xs text-slate-400">{e.place}</p>
                  <p className="mt-2 text-sm text-slate-300">{e.qualification}</p>
                  <p className="text-xs text-slate-400">{e.period}</p>
                  <p className="mt-2 text-sm font-semibold text-violet-300">{e.result}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
