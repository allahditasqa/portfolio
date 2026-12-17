import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

export function Reveal({ children, delay = 0, className, as = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'article' }) {
  const reduce = useReducedMotion()
  const M = motion[as]
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </M>
  )
}

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-block rounded-full px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest ${dark ? 'bg-zinc-800 text-gold' : 'bg-orange-100/60 text-flame'}`}>
      {children}
    </span>
  )
}

export function SectionTitle({ eyebrow, title, intro, dark }: { eyebrow: string; title: ReactNode; intro?: string; dark?: boolean }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl ${dark ? 'text-white' : 'text-zinc-900'}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>{intro}</p>}
    </div>
  )
}
