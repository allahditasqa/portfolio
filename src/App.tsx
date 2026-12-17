import { useRef, useState } from 'react'
import About from './components/About'
import Approach from './components/Approach'
import Archive from './components/Archive'
import Contact from './components/Contact'
import Expertise from './components/Expertise'
import Faq from './components/Faq'
import Featured from './components/Featured'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import InquiryDrawer from './components/InquiryDrawer'
import MobileDock from './components/MobileDock'
import Packages from './components/Packages'
import StatsBand from './components/StatsBand'

export default function App() {
  const drawer = useRef<HTMLDialogElement>(null)
  const [topic, setTopic] = useState('')
  const openInquiry = (t = '') => { setTopic(t); drawer.current?.showModal() }
  const plain = () => openInquiry()

  return (
    <>
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to projects</a>
      <Header onInquiry={plain} />
      <main>
        <Hero />
        <Featured />
        <Expertise />
        <Packages onInquiry={openInquiry} />
        <Archive />
        <Approach />
        <StatsBand />
        <About />
        <Contact onInquiry={plain} />
        <Faq />
      </main>
      <Footer onInquiry={plain} />
      <MobileDock onInquiry={plain} />
      <InquiryDrawer dialogRef={drawer} topic={topic} />
    </>
  )
}
