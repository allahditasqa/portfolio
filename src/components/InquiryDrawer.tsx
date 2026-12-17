import { useRef, type RefObject } from 'react'
import { Mail, X } from 'lucide-react'
import { site, waLink } from '../data'
import { WhatsappIcon } from './Icons'
import { closedByAny, useLightDismiss } from './useDialog'

export default function InquiryDrawer({ dialogRef, topic }: { dialogRef: RefObject<HTMLDialogElement | null>; topic: string }) {
  const form = useRef<HTMLFormElement>(null)
  useLightDismiss(dialogRef)

  const compose = () => {
    const f = new FormData(form.current!)
    const name = String(f.get('name') || '').trim()
    const type = String(f.get('type') || '')
    const msg = String(f.get('message') || '').trim()
    return { type, subject: `QA inquiry: ${type}`, body: `Hi Allah, I am ${name || '(name)'}.\nInterested in: ${type}\n\n${msg}` }
  }
  const valid = () => form.current?.reportValidity() ?? false

  return (
    <dialog ref={dialogRef} {...closedByAny} aria-labelledby="inq-title" className="drawer border-l-4 border-zinc-100 bg-white p-0 text-zinc-900 shadow-2xl">
      <form ref={form} key={topic} className="flex h-full flex-col gap-5 overflow-y-auto p-7" onSubmit={e => e.preventDefault()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 id="inq-title" className="font-display text-3xl font-black">Project inquiry</h1>
            <p className="mt-1 text-sm text-zinc-500">Choose how to send it. Nothing is stored on this site.</p>
          </div>
          <button type="button" aria-label="Close" onClick={() => dialogRef.current?.close()} className="grid size-10 shrink-0 place-items-center rounded-xl border border-zinc-200 hover:bg-zinc-50"><X className="size-5" /></button>
        </div>
        <label className="block text-sm font-bold">Your name
          <input name="name" required autoComplete="name" className="mt-2 w-full rounded-2xl border border-zinc-200 px-4 py-3 font-normal" />
        </label>
        <label className="block text-sm font-bold">What do you need?
          <select name="type" defaultValue={topic || 'Test automation setup'} className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 font-normal">
            <option>Test automation setup</option>
            <option>API and performance testing</option>
            <option>QA strategy and CI gates</option>
            <option>Full-time role</option>
            <option>Something else</option>
          </select>
        </label>
        <label className="block text-sm font-bold">Message
          <textarea name="message" required rows={5} placeholder="What are you building and what hurts today?" className="mt-2 w-full rounded-2xl border border-zinc-200 px-4 py-3 font-normal" />
        </label>
        <div className="mt-auto grid gap-3">
          <button type="button" onClick={() => valid() && window.open(waLink(compose().body), '_blank', 'noopener')} className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3.5 font-bold text-white hover:bg-green-700"><WhatsappIcon className="size-4" />Send on WhatsApp</button>
          <button type="button" onClick={() => { if (!valid()) return; const c = compose(); location.href = `mailto:${site.email}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(c.body)}` }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3.5 font-bold text-gold hover:bg-zinc-800"><Mail className="size-4" />Send by email</button>
        </div>
      </form>
    </dialog>
  )
}
