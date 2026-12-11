import { useEffect, useState } from 'react'
import { ArrowDown, Download, Github, Linkedin, Mail, GraduationCap, Sparkles, Code2 } from 'lucide-react'
import { profile, roles } from '../data/portfolioData'

const code = [
  ['const', ' developer', ' = {'],
  ['  name', ': ', "'Adlin Sakini S R',"],
  ['  focus', ': ', "['Full Stack', 'AI/ML', 'Cloud'],"],
  ['  languages', ': ', "['Java', 'C', 'C++', 'Python'],"],
  ['  stack', ': ', "['React', 'Node.js', 'Spring Boot'],"],
  ['  tools', ': ', "['Git', 'Docker', 'Kubernetes'],"],
  ['  status', ': ', "'Open to internships',"],
  ['};', '', ''],
]
const tone = ['text-violet-300', 'text-slate-300', 'text-blue-300']

function CodeCard() {
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-rose-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-300/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 text-xs text-slate-500">developer.js</span>
      </div>
      <pre className="flex-1 overflow-hidden p-5 font-mono text-[11px] leading-7 sm:text-xs">
        {code.map((row, n) => (
          <div key={n} className="flex gap-4">
            <span className="w-3 select-none text-right text-slate-600">{n + 1}</span>
            <code>{row.map((t, k) => <span key={k} className={tone[k]}>{t}</span>)}</code>
          </div>
        ))}
        <span aria-hidden className="ml-7 mt-2 inline-block h-4 w-2 animate-pulse bg-violet-400" />
      </pre>
    </div>
  )
}

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600)
    return () => clearInterval(t)
  }, [])

  const social = [
    { href: profile.github, label: 'GitHub', Icon: Github },
    { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
  ]
  const floaters = [
    { text: 'CGPA: 9.04/10', Icon: GraduationCap, pos: '-left-4 top-10 sm:-left-10' },
    { text: 'CSE Student', Icon: Code2, pos: '-right-3 top-1/2 sm:-right-10' },
    { text: 'AI & Full Stack', Icon: Sparkles, pos: 'bottom-6 -left-3 sm:-left-12' },
  ]

  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-14 px-5 py-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="badge border-violet-400/30 bg-violet-500/10 text-violet-200">Computer Science & Engineering Student</span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">Hi, I'm Adlin Sakini S R.</h1>
          <p className="mt-4 text-xl font-semibold text-slate-300 sm:text-2xl">Building Intelligent Solutions Through Code.</p>
          <p aria-live="polite" className="mt-4 h-9 bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">{roles[i]}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-400">
            I'm a Computer Science and Engineering student passionate about building scalable applications, exploring intelligent technologies, and transforming innovative ideas into practical solutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">Explore My Work <ArrowDown size={16} /></a>
            <a href={profile.resume} download className="btn-ghost"><Download size={16} /> Download Resume</a>
          </div>
          <div className="mt-8 flex gap-3">
            {social.map(({ href, label, Icon }) => (
              <a key={label} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noreferrer" aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white/5 text-slate-300 transition hover:border-violet-400/50 hover:text-white">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xs sm:max-w-sm">
          <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-500/40 to-violet-600/40 blur-xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 bg-surface shadow-2xl">
            <CodeCard />
          </div>
          {floaters.map(({ text, Icon, pos }, n) => (
            <div key={text} style={{ animationDelay: `${n * 1.2}s` }}
              className={`absolute ${pos} flex animate-float items-center gap-2 rounded-xl border border-white/10 bg-ink/80 px-3 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur`}>
              <Icon size={14} className="text-violet-400" /> {text}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
