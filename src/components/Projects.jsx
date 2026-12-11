import { Github, ExternalLink } from 'lucide-react'
import { Section, Reveal } from './ui'
import { projects } from '../data/portfolioData'

function ProjectCard({ p }) {
  const Icon = p.icon
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="relative grid h-44 place-items-center overflow-hidden bg-gradient-to-br from-blue-600/30 via-violet-600/20 to-ink">
        <div aria-hidden className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(148,163,184,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.25)_1px,transparent_1px)] [background-size:28px_28px]" />
        <Icon size={56} className="relative text-white/90" strokeWidth={1.3} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-violet-300">{p.category}</p>
        <h3 className="mt-2 text-lg font-semibold text-white">{p.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="badge">{t}</li>)}</ul>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {p.github ? (
            <a href={p.github} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2"><Github size={16} /> GitHub</a>
          ) : (
            <span className="btn-ghost cursor-not-allowed !px-4 !py-2 opacity-60" aria-disabled="true" title="Repository link to be added"><Github size={16} /> GitHub link coming soon</span>
          )}
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary !px-4 !py-2"><ExternalLink size={16} /> Live Demo</a>}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Featured Projects" subtitle="Some of the things I've built and explored.">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, n) => <Reveal key={p.title} delay={n * 100}><ProjectCard p={p} /></Reveal>)}
      </div>
    </Section>
  )
}
