import { ClipboardList, ShieldCheck, Workflow } from 'lucide-react'
import { Reveal, SectionTitle } from './Reveal'

const steps = [
  { icon: ClipboardList, n: '01', title: 'Plan the risk', text: 'Start from what can hurt users and the business, then write traceable test cases with clear expected results.' },
  { icon: Workflow, n: '02', title: 'Automate what repeats', text: 'Page Object Model, fixtures and reports a team can read. Manual testing stays where judgment matters.' },
  { icon: ShieldCheck, n: '03', title: 'Gate every push', text: 'Type check, lint, traceability and tests run in CI, so a broken change is caught before release.' },
]

export default function Approach() {
  return (
    <section className="bg-white py-20" aria-label="How I work">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="How I work" title={<>Quality as a <span className="text-flame">process</span></>} intro="Three habits behind every framework in my portfolio." />
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.08} className="rounded-3xl bg-zinc-50 p-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-flame text-white"><s.icon className="size-7" aria-hidden /></span>
                <span className="font-display text-5xl font-black text-zinc-200">{s.n}</span>
              </div>
              <h3 className="font-display text-2xl font-black text-zinc-900">{s.title}</h3>
              <p className="mt-2 text-zinc-500">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
