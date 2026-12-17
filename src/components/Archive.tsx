import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ExternalLink, Search, X } from 'lucide-react'
import { caseStudy, categories, projects, type Category, type Project } from '../data'
import { GithubIcon } from './Icons'
import { Reveal, SectionTitle } from './Reveal'
import { closedByAny, useLightDismiss } from './useDialog'

export default function Archive() {
  const [cat, setCat] = useState<'all' | Category>('all')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<Project | null>(null)
  const ref = useRef<HTMLDialogElement>(null)
  useLightDismiss(ref)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return projects.filter(p => (cat === 'all' || p.cat === cat) && (!s || `${p.title} ${p.desc} ${p.stack}`.toLowerCase().includes(s)))
  }, [cat, q])

  return (
    <section id="projects" className="bg-white py-20" aria-label="Project archive">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Project archive" title={<>All <span className="text-flame">projects</span></>} intro="Filter by type or search by tool. Select a card for details." />

        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-zinc-100 bg-zinc-50 p-4 lg:flex-row lg:items-center">
          <div role="group" aria-label="Filter projects" className="flex gap-2 overflow-x-auto pb-1 lg:flex-1">
            {categories.map(c => (
              <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${cat === c.id ? 'bg-flame text-white shadow-md' : 'bg-white text-zinc-600 hover:text-flame'}`}>
                {c.label}
              </button>
            ))}
          </div>
          <label className="relative block lg:w-72">
            <span className="sr-only">Search projects</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-zinc-400" aria-hidden />
            <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search tools, e.g. k6" className="w-full rounded-2xl border border-zinc-200 bg-white py-3 pl-11 pr-4 text-sm" />
          </label>
        </div>

        <p className="sr-only" aria-live="polite">{list.length} projects shown</p>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map(p => (
              <motion.li layout key={p.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.25 }}>
                <button type="button" onClick={() => setOpen(p)} className="group flex h-full w-full flex-col rounded-2xl border border-zinc-100 bg-white p-5 text-left transition-all hover:-translate-y-1 hover:border-flame hover:shadow-lg">
                  <div className="mb-4 flex items-center justify-between">
                    <img src={p.icon} alt="" width={40} height={40} loading="lazy" className="size-10" />
                    <span className="rounded-md bg-ink px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-gold">{p.metric}</span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold leading-snug text-zinc-900 group-hover:text-flame">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-zinc-500">{p.desc}</p>
                  <span className="mt-4 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">{p.stack}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {list.length === 0 && <Reveal><p className="py-12 text-center text-zinc-500">No project matches that search. Try another tool name.</p></Reveal>}
      </div>

      <dialog ref={ref} {...closedByAny} aria-labelledby="proj-title" onClose={() => setOpen(null)} className="w-[min(36rem,92vw)] rounded-3xl border-4 border-zinc-100 bg-white p-0 text-zinc-900 shadow-2xl">
        {open && (
          <div className="p-7">
            <div className="flex items-start justify-between gap-4">
              <img src={open.icon} alt="" width={56} height={56} className="size-14" />
              <form method="dialog"><button aria-label="Close" className="grid size-10 place-items-center rounded-xl border border-zinc-200 hover:bg-zinc-50"><X className="size-5" /></button></form>
            </div>
            <h1 id="proj-title" className="mt-4 font-display text-2xl font-black">{open.title}</h1>
            <p className="mt-1 font-mono text-xs font-bold uppercase tracking-widest text-flame">{open.metric}</p>
            <p className="mt-4 text-zinc-600">{open.desc}</p>
            <p className="mt-4 rounded-2xl bg-zinc-50 p-4 font-mono text-xs font-bold uppercase tracking-wider text-zinc-600">{open.stack}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={caseStudy(open)} className="inline-flex items-center gap-2 rounded-xl bg-flame px-5 py-3 font-bold text-white hover:bg-flame-dark">Read case study</a>
              <a href={open.url} className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 font-bold text-gold hover:bg-zinc-800"><GithubIcon className="size-4" />Repository <ExternalLink className="size-4" aria-hidden /></a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
