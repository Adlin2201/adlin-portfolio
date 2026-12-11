import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'
import { idOf } from './ui'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const o = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ;[...navLinks, 'Beyond'].forEach((l) => { const el = document.getElementById(idOf(l)); el && o.observe(el) })
    return () => o.disconnect()
  }, [])

  const link = (l) => (
    <a key={l} href={`#${idOf(l)}`} onClick={() => setOpen(false)}
      aria-current={active === idOf(l) ? 'true' : undefined}
      className={`rounded-lg px-3 py-2 text-sm font-medium transition ${active === idOf(l) ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}>
      {l}
    </a>
  )

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-bold text-white">{profile.initials}</span>
          <span className="font-semibold text-white">{profile.short}</span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map(link)}
          <a href="#contact" className="btn-primary ml-3 !px-4 !py-2">Let's Connect</a>
        </div>
        <button className="rounded-lg p-2 text-slate-300 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="flex flex-col gap-1 border-t border-line bg-ink px-5 py-4 lg:hidden">
          {navLinks.map(link)}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2">Let's Connect</a>
        </div>
      )}
    </header>
  )
}
