import { FolderKanban, MessageSquarePlus, Phone } from 'lucide-react'
import { waLink } from '../data'
import { WhatsappIcon } from './Icons'

export default function MobileDock({ onInquiry }: { onInquiry: () => void }) {
  const item = 'flex flex-1 flex-col items-center gap-1 py-3 text-[11px] font-bold text-zinc-700'
  return (
    <>
      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-gray-100 bg-white/95 backdrop-blur-md lg:hidden">
        <a href={waLink()} className={item}><Phone className="size-5 text-green-600" aria-hidden />Call / Chat</a>
        <a href="#projects" className={item}><FolderKanban className="size-5 text-flame" aria-hidden />Projects</a>
        <button type="button" onClick={onInquiry} className={item}><MessageSquarePlus className="size-5 text-flame" aria-hidden />Inquiry</button>
      </nav>
      <a href={waLink()} aria-label="Chat on WhatsApp" className="fixed bottom-6 right-6 z-30 hidden size-14 place-items-center rounded-full bg-green-600 text-white shadow-lg transition-transform hover:scale-110 lg:grid"><WhatsappIcon className="size-7" /></a>
    </>
  )
}
