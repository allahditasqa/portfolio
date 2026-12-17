import { CheckCircle2, MapPin } from 'lucide-react'
import { jobs, site, tools } from '../data'
import { Reveal, SectionTitle } from './Reveal'

const highlights = ['Frameworks built from scratch, not copied templates', 'Honest defect reports with evidence', 'Comfortable with web, mobile, API and load testing']

export default function About() {
  return (
    <section id="about" className="bg-white py-20" aria-label="About">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-md">
            <img src={site.avatar} alt="" width={460} height={460} loading="lazy" className="aspect-square w-full -rotate-3 rounded-3xl border-4 border-zinc-100 object-cover shadow-xl" />
            <span className="absolute -bottom-4 -right-2 flex items-center gap-2 rounded-2xl bg-ink px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest text-gold"><MapPin className="size-4" aria-hidden />Islamabad, PK</span>
          </Reveal>
          <Reveal>
            <span className="inline-block rounded-full bg-orange-100/60 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-flame">About me</span>
            <h2 className="mt-4 font-display text-4xl font-black tracking-tight text-zinc-900 sm:text-5xl">Test suites a team can <span className="text-flame">trust</span></h2>
            <p className="mt-5 text-lg text-zinc-500">SQA Engineer / SDET with hands-on experience in web, mobile and backend testing. I care about clear cases, honest defect reports and checks that run on every push.</p>
            <ul className="mt-6 space-y-3">
              {highlights.map(h => <li key={h} className="flex items-start gap-3 text-zinc-700"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-600" aria-hidden />{h}</li>)}
            </ul>
            <p className="mt-6 text-sm text-zinc-500">Education: BS Software Engineering, NUML (2018 – 2022).</p>
          </Reveal>
        </div>

        <div className="mt-20">
          <SectionTitle eyebrow="Career" title={<>Work <span className="text-flame">experience</span></>} />
          <ol className="mx-auto max-w-4xl space-y-5 border-l-2 border-orange-200 pl-6 sm:pl-8">
            {jobs.map(j => (
              <Reveal as="li" key={j.title + j.when} className="relative rounded-3xl bg-zinc-50 p-6">
                <span aria-hidden className="absolute -left-[2.2rem] top-8 size-3.5 rounded-full border-4 border-white bg-flame sm:-left-[2.7rem]" />
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-flame">{j.when}</p>
                <h3 className="mt-1 font-display text-xl font-extrabold text-zinc-900">{j.title} <span className="font-medium text-zinc-500">· {j.org}</span></h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-zinc-600">{j.points.map(p => <li key={p}>{p}</li>)}</ul>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="mt-20">
          <SectionTitle eyebrow="Toolbox" title={<>Tools I <span className="text-flame">use</span></>} />
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {tools.map(t => (
              <li key={t.name} className="flex flex-col items-center gap-3 rounded-2xl border border-zinc-100 bg-white p-4 text-center transition-colors hover:border-flame">
                <img src={t.icon} alt="" width={40} height={40} loading="lazy" className="size-10" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-600">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
