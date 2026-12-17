import { Check, Clock } from 'lucide-react'
import { packages, waLink } from '../data'
import { Reveal, SectionTitle } from './Reveal'

export default function Packages({ onInquiry }: { onInquiry: (topic: string) => void }) {
  return (
    <section id="services" className="bg-zinc-50 py-20" aria-label="Services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Services" title={<>QA <span className="text-flame">packages</span></>} intro="Every project is scoped individually. Tell me what you are building and I will suggest a plan and a quote." />
        <ul className="grid gap-6 lg:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="relative flex flex-col rounded-3xl border border-zinc-100 bg-white p-7 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-lg bg-ink px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-gold">{p.badge}</span>
                <span className="rounded-lg bg-orange-100/60 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-flame">{p.highlight}</span>
              </div>
              <h3 className="font-display text-2xl font-black text-zinc-900">{p.title}</h3>
              <p className="mt-1 text-zinc-500">{p.note}</p>
              <ul className="my-6 space-y-3 rounded-2xl bg-zinc-50 p-5">
                {p.items.map(it => (
                  <li key={it} className="flex items-start gap-3 text-sm text-zinc-600"><Check className="mt-0.5 size-4 shrink-0 text-flame" aria-hidden />{it}</li>
                ))}
              </ul>
              <p className="mb-5 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-500"><Clock className="size-4" aria-hidden />{p.turnaround}</p>
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-zinc-100 pt-5">
                <span className="font-display text-lg font-black text-zinc-900">Custom quote</span>
                <button type="button" onClick={() => onInquiry(p.title)} className="rounded-xl bg-flame px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-flame-dark">Book a call</button>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm text-zinc-500">Prefer chat? <a className="font-bold text-flame underline" href={waLink('Hi Allah, I would like to discuss a QA project.')}>Message me on WhatsApp</a>.</p>
      </div>
    </section>
  )
}
