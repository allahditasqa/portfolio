import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { stats } from '../data'

function Counter({ value }: { value: string }) {
  const n = parseInt(value, 10)
  const suffix = value.replace(/^\d+/, '')
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? n : 0)
  useEffect(() => {
    if (!inView || reduce) { if (inView) setV(n); return }
    const c = animate(0, n, { duration: 1.4, ease: 'easeOut', onUpdate: x => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, n, reduce])
  return <span ref={ref}>{v}{suffix}</span>
}

export default function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-flame py-16" aria-label="Numbers">
      <div aria-hidden className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 1.5px, transparent 1.5px)', backgroundSize: '22px 22px' }} />
      <dl className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s, i) => (
          <div key={s.label}>
            <dd className={`font-display text-5xl font-black sm:text-6xl ${i % 2 ? 'text-gold' : 'text-white'}`}><Counter value={s.value} /></dd>
            <dt className="mt-2 font-mono text-xs font-bold uppercase tracking-widest text-white/90">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}
