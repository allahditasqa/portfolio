import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { site, waLink } from '../data'
import { WhatsappIcon } from './Icons'

const links = [
  ['Home', '#top'], ['Projects', '#projects'], ['Services', '#services'], ['Experience', '#about'], ['FAQ', '#faq'], ['Contact', '#contact'],
] as const

export default function Header({ onInquiry }: { onInquiry: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-flame font-display text-lg font-black text-white transition-transform group-hover:-rotate-6">AD</span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-extrabold text-zinc-900">{site.name}</span>
            <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">QA Automation · SDET</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-flame">{l}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={onInquiry} className="hidden rounded-xl bg-ink px-4 py-2.5 text-sm font-bold text-gold transition-colors hover:bg-zinc-800 sm:block">Hire Me</button>
          <a href={waLink()} className="hidden items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-green-700 md:flex">
            <WhatsappIcon className="size-4" />WhatsApp
          </a>
          <button type="button" className="grid size-11 place-items-center rounded-xl border border-gray-200 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o => !o)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-gray-100 bg-white px-4 pb-4 lg:hidden">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-medium text-zinc-700 hover:bg-orange-50">{l}</a>
          ))}
          <button type="button" onClick={() => { setOpen(false); onInquiry() }} className="mt-2 w-full rounded-xl bg-ink px-4 py-3 font-bold text-gold">Hire Me</button>
        </nav>
      )}
    </header>
  )
}
