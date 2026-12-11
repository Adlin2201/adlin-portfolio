import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'
import { idOf } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-bold text-white">{profile.initials}</span>
          <p className="text-sm text-slate-400">Designed & Developed by {profile.name}<br />© {new Date().getFullYear()} All rights reserved.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
          {navLinks.map((l) => <a key={l} href={`#${idOf(l)}`} className="hover:text-white">{l}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-slate-400 hover:text-white"><Github size={20} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-slate-400 hover:text-white"><Linkedin size={20} /></a>
          <a href="#home" aria-label="Back to top" className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/5 text-slate-200 hover:border-violet-400/50"><ArrowUp size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
