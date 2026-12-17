import { Code2, Gauge, Plug, Smartphone, type LucideIcon } from 'lucide-react'
import { expertise } from '../data'
import { Reveal, SectionTitle } from './Reveal'

const icons: Record<string, LucideIcon> = { code: Code2, plug: Plug, smartphone: Smartphone, gauge: Gauge }
const tones = {
  flame: { box: 'bg-flame/15 text-flame', hover: 'hover:border-flame' },
  gold: { box: 'bg-gold/15 text-gold', hover: 'hover:border-gold' },
  green: { box: 'bg-green-500/15 text-green-400', hover: 'hover:border-green-500' },
}

export default function Expertise() {
  return (
    <section className="bg-ink py-20" aria-label="Core expertise">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle dark eyebrow="Core expertise" title={<>Why work <span className="text-gold">with me</span></>} intro="Four things I do every week, across web, mobile and backend products." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((e, i) => {
            const Icon = icons[e.icon]
            const t = tones[e.tone]
            return (
              <Reveal as="li" key={e.title} delay={i * 0.07} className={`rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 transition-colors ${t.hover}`}>
                <span className={`mb-5 grid size-12 place-items-center rounded-2xl ${t.box}`}><Icon className="size-6" aria-hidden /></span>
                <h3 className="font-display text-xl font-extrabold text-white">{e.title}</h3>
                <p className="mt-2 text-zinc-400">{e.text}</p>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
