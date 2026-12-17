import { site } from '../data'
import { GithubIcon, LinkedinIcon } from './Icons'

export default function Footer({ onInquiry }: { onInquiry: () => void }) {
  return (
    <>
      <section className="bg-ink py-20 text-center" aria-label="Call to action">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-4xl font-black text-white sm:text-5xl">Ready to ship with <span className="text-flame">confidence</span>?</h2>
          <p className="mt-4 text-lg text-zinc-400">Open to QA Automation, SDET and Quality Lead roles, and collaborations.</p>
          <button type="button" onClick={onInquiry} className="mt-8 rounded-xl bg-flame px-8 py-4 font-bold text-white transition-colors hover:bg-flame-dark">Hire Me</button>
        </div>
      </section>
      <footer className="border-t border-zinc-800 bg-zinc-950 pb-28 pt-12 text-zinc-400 lg:pb-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
          <div className="text-center md:text-left">
            <p className="font-display text-xl font-extrabold text-gold">{site.name}</p>
            <p className="text-sm">{site.role} · Islamabad, Pakistan</p>
          </div>
          <div className="flex items-center gap-4">
            <a href={site.github} aria-label="GitHub" className="hover:text-white"><GithubIcon className="size-6" /></a>
            <a href={site.linkedin} aria-label="LinkedIn" className="hover:text-white"><LinkedinIcon className="size-6" /></a>
            <a href={`mailto:${site.email}`} className="text-sm hover:text-white">{site.email}</a>
          </div>
          <p className="text-sm">© 2026 {site.name}</p>
        </div>
      </footer>
    </>
  )
}
