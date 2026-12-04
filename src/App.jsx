import { useEffect, useRef, useState, lazy, Suspense, useCallback } from 'react'
import { MotionConfig } from 'framer-motion'
import { S, env } from './animations/state'
import SmoothScroll from './components/SmoothScroll'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import LoadingScreen from './components/LoadingScreen'
import Footer from './components/Footer'
import ScrollControls from './components/ScrollControls'
import Hero from './sections/Hero'
import About from './sections/About'
import Vision from './sections/Vision'
import Services from './sections/Services'
import Clients from './sections/Clients'
import Contact from './sections/Contact'

// The 3D scene is lazy-loaded so the HTML content renders first.
const Scene = lazy(() => import('./three/Scene'))

function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [gl, setGl] = useState(hasWebGL() ? 'loading' : 'none') // loading | ok | none (no WebGL: content stays fully usable)
  const [service, setService] = useState({ i: 0, m: 0, inView: false })
  const [about, setAbout] = useState({ i: 0, inView: false, pick: null })
  const pickAbout = useCallback((n) => about.pick?.(n), [about.pick])
  const hotspotLayer = useRef(null)
  const onReady = useCallback(() => setReady(true), [])
  const onUp = useCallback(() => { setGl('ok'); setReady(true) }, [])
  const onFail = useCallback(() => { setGl('none'); setReady(true) }, [])

  useEffect(() => {
    const t = setTimeout(onReady, 3500) // never trap the visitor behind the loader
    const move = (e) => { S.mx = (e.clientX / window.innerWidth) * 2 - 1; S.my = -((e.clientY / window.innerHeight) * 2 - 1) }
    if (!env.mobile && !env.reduced) window.addEventListener('pointermove', move)
    return () => { clearTimeout(t); window.removeEventListener('pointermove', move) }
  }, [onReady])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <SmoothScroll />
      <LoadingScreen ready={ready} />
      <ScrollProgress />
      <Navbar />
      {gl !== 'none' && <Suspense fallback={null}><Scene onUp={onUp} onFail={onFail} service={service} about={about} onAboutPick={pickAbout} portal={hotspotLayer} /></Suspense>}
      <main id="main">
        <Hero go={ready && gl !== 'loading'} gl={gl !== 'none'} />
        <About onChange={setAbout} />
        <Vision />
        <Services onChange={setService} />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <ScrollControls />
      <div className="hot-layer" ref={hotspotLayer} />
      <div className="world-grid" aria-hidden="true" />
    </MotionConfig>
  )
}
