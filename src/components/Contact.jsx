import { useState } from 'react'
import { Mail, Phone, MapPin, User, Github, Linkedin, Send } from 'lucide-react'
import { Section, Reveal } from './ui'
import { profile } from '../data/portfolioData'

const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (!v.subject.trim()) e.subject = 'Enter a subject.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

export default function Contact() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = (k) => (e) => setV({ ...v, [k]: e.target.value })

  // No backend connected: submitting opens the visitor's email app with a prefilled message.
  const submit = (e) => {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length) return
    const body = `${v.message}\n\nFrom: ${v.name} (${v.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setV(empty)
  }

  const details = [
    { Icon: User, text: profile.name },
    { Icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { Icon: MapPin, text: profile.location },
  ]

  const field = (k, label, props = {}) => (
    <div>
      <label htmlFor={k} className="mb-1.5 block text-sm font-medium text-slate-300">{label}</label>
      {k === 'message' ? (
        <textarea id={k} rows={5} value={v[k]} onChange={change(k)} aria-invalid={!!errors[k]} aria-describedby={`${k}-err`}
          className="w-full rounded-xl border border-line bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500" />
      ) : (
        <input id={k} value={v[k]} onChange={change(k)} aria-invalid={!!errors[k]} aria-describedby={`${k}-err`} {...props}
          className="w-full rounded-xl border border-line bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500" />
      )}
      <p id={`${k}-err`} className="mt-1 min-h-[1rem] text-xs text-rose-400">{errors[k]}</p>
    </div>
  )

  return (
    <Section id="contact" title="Let's Build Something Together." subtitle="Have an opportunity, an interesting idea, or just want to connect? I'd love to hear from you.">
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="card h-full p-8">
            <ul className="space-y-5">
              {details.map(({ Icon, text, href }) => (
                <li key={text} className="flex items-center gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/5 text-violet-300"><Icon size={18} /></span>
                  {href ? <a href={href} className="text-sm hover:text-white">{text}</a> : <span className="text-sm">{text}</span>}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary"><Mail size={16} /> Email Me</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost"><Linkedin size={16} /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost"><Github size={16} /> GitHub</a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <form onSubmit={submit} noValidate className="card p-8 hover:translate-y-0">
            {field('name', 'Name', { autoComplete: 'name' })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
            {field('subject', 'Subject')}
            {field('message', 'Message')}
            <button type="submit" className="btn-primary w-full"><Send size={16} /> Send via Email App</button>
            <p role="status" className="mt-3 text-xs text-slate-400">
              {sent ? 'Your email app should now be open with the message ready to send.' : 'This form opens your email app with the message prefilled. No data is stored.'}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
