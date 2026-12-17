import { ChevronDown } from 'lucide-react'
import { faqs } from '../data'
import { SectionTitle } from './Reveal'

export default function Faq() {
  return (
    <section id="faq" className="bg-zinc-50 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionTitle eyebrow="FAQ" title={<>Common <span className="text-flame">questions</span></>} />
        <div className="accordion space-y-3" role="group" aria-label="Frequently asked questions">
          {faqs.map(f => (
            <details key={f.q} className="rounded-2xl border border-zinc-100 bg-white">
              <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-display text-lg font-extrabold text-zinc-900">
                {f.q}<ChevronDown className="chev size-5 shrink-0 text-flame transition-transform" aria-hidden />
              </summary>
              <p className="px-5 pb-5 text-zinc-500">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
