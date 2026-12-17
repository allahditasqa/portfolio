import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { site, waLink } from '../data'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons'
import { Reveal } from './Reveal'

const info = [
  { icon: MapPin, label: 'Location', value: 'Islamabad, Pakistan' },
  { icon: Phone, label: 'WhatsApp', value: site.phoneDisplay, href: waLink() },
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: Clock, label: 'Working hours', value: 'Mon – Fri, PKT. I usually reply within a day.' },
]

export default function Contact({ onInquiry }: { onInquiry: () => void }) {
  return (
    <section id="contact" className="bg-white py-20" aria-label="Contact">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <span className="inline-block rounded-full bg-orange-100/60 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-flame">Contact</span>
          <h2 className="mt-4 font-display text-4xl font-black tracking-tight text-zinc-900 sm:text-5xl">Let's talk about <span className="text-flame">your project</span></h2>
          <ul className="mt-8 space-y-3">
            {info.map(i => (
              <li key={i.label} className="flex items-center gap-4 rounded-2xl bg-zinc-50 p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-flame"><i.icon className="size-5" aria-hidden /></span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">{i.label}</p>
                  {i.href ? <a href={i.href} className="break-words font-medium text-zinc-900 hover:text-flame">{i.value}</a> : <p className="font-medium text-zinc-900">{i.value}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-between rounded-3xl border-4 border-zinc-100 bg-ink p-8 text-white">
          <div>
            <h3 className="font-display text-3xl font-black text-gold">Quick inquiry</h3>
            <p className="mt-3 text-zinc-400">Share what you are building and what needs testing. I will reply with questions and a suggested scope.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={onInquiry} className="rounded-xl bg-flame px-6 py-3.5 font-bold text-white hover:bg-flame-dark">Start an inquiry</button>
            <a href={waLink()} className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 font-bold text-white hover:bg-green-700"><WhatsappIcon className="size-4" />WhatsApp</a>
            <a href={site.linkedin} className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-5 py-3.5 font-bold text-white hover:bg-zinc-800"><LinkedinIcon className="size-4" />LinkedIn</a>
            <a href={site.github} className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-5 py-3.5 font-bold text-white hover:bg-zinc-800"><GithubIcon className="size-4" />GitHub</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
