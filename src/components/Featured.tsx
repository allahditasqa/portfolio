import { ArrowUpRight, Star } from 'lucide-react'
import { caseStudy, projects } from '../data'
import { Reveal, SectionTitle } from './Reveal'

export default function Featured() {
  const items = projects.filter(p => p.featured)
  return (
    <section className="bg-white py-20" aria-labelledby="featured-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Featured work" title={<span id="featured-title">Case studies that <span className="text-flame">ship</span></span>} intro="Public repositories with their own READMEs. Demo targets are public practice sites and APIs." />
        <ul className="grid gap-6 md:grid-cols-3">
          {items.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.08} className="group overflow-hidden rounded-3xl bg-zinc-50">
              <a href={caseStudy(p)} className="flex h-full flex-col">
                <div className="relative grid h-48 place-items-center overflow-hidden bg-zinc-100">
                  <img src={p.icon} alt="" width={72} height={72} loading="lazy" className="size-[72px] transition-transform duration-500 group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full bg-flame px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">Featured</span>
                  <span className="absolute bottom-4 right-4 rounded-lg bg-ink px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-gold">{p.metric}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500"><Star className="size-3.5 fill-gold text-gold" aria-hidden />Open source</div>
                  <h3 className="font-display text-xl font-extrabold text-zinc-900 transition-colors group-hover:text-flame">{p.title}</h3>
                  <p className="mt-2 flex-1 text-zinc-500">{p.desc}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-zinc-200 pt-4">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-500">{p.stack}</span>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-flame">Case study <ArrowUpRight className="size-4" aria-hidden /></span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
