import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, BadgeCheck, Download, FlaskConical, Layers, Timer, Workflow } from 'lucide-react'
import { site, waLink } from '../data'
import { WhatsappIcon } from './Icons'

const strip = [
  { icon: Timer, value: '4+', label: 'Years experience' },
  { icon: Layers, value: '15', label: 'Public projects' },
  { icon: FlaskConical, value: '450+', label: 'Test cases written' },
  { icon: Workflow, value: 'CI/CD', label: 'Quality gates' },
]

export default function Hero() {
  const reduce = useReducedMotion()
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/3 size-[40rem] rounded-full bg-flame/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 right-10 size-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-28">
        <div className="lg:col-span-7">
          <motion.span initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/80 px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-gold">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-green-500" /></span>
            Available for work
          </motion.span>
          <motion.h1 initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-6 font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl xl:text-8xl">
            I make releases <span className="text-flame">trustworthy</span>.
          </motion.h1>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-6 max-w-xl text-lg text-zinc-400">
            I'm {site.name}, a {site.role} in Islamabad. I build automation frameworks from scratch, trace test cases to code and put quality gates into CI/CD for web, mobile and API products.
          </motion.p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-flame px-6 py-3.5 font-bold text-white transition-colors hover:bg-flame-dark">Explore Projects <ArrowRight className="size-4" /></a>
            <a href={site.cv} download className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-6 py-3.5 font-bold text-gold transition-colors hover:bg-zinc-800"><Download className="size-4" />Download CV</a>
            <a href={waLink()} className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 font-bold text-white transition-colors hover:bg-green-700"><WhatsappIcon className="size-4" />WhatsApp</a>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-8 sm:grid-cols-4">
            {strip.map(s => (
              <div key={s.label}>
                <s.icon className="mb-2 size-5 text-flame" aria-hidden />
                <dd className="font-display text-2xl font-black">{s.value}</dd>
                <dt className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <motion.div initial={reduce ? false : { opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative mx-auto w-full max-w-sm lg:col-span-5">
          <img src={site.avatar} alt="Allah Ditta, QA Automation Engineer in Islamabad" width={460} height={460} className="aspect-square w-full rotate-3 rounded-[40px] border-4 border-zinc-800 object-cover shadow-2xl" />
          <div className="absolute -left-3 -top-3 animate-bounce rounded-2xl bg-flame px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest motion-reduce:animate-none">Playwright · Cypress</div>
          <div className="absolute -bottom-4 -right-3 flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest text-gold"><BadgeCheck className="size-4" />SQA · SDET</div>
        </motion.div>
      </div>
    </section>
  )
}
