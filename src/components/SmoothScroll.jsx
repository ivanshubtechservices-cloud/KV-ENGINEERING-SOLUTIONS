import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { env, STORIES } from '../animations/state'
gsap.registerPlugin(ScrollTrigger)

let lenis = null

export const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  const top = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY
  if (lenis) lenis.scrollTo(top, { duration: 1.4, force: true })
  else window.scrollTo({ top, behavior: env.reduced ? 'auto' : 'smooth' })
  history.replaceState(null, '', id === 'home' ? window.location.pathname : '#' + id)
}

export const scrollToY = (y, duration = 1.4) => {
  if (lenis) lenis.scrollTo(y, { duration, force: true })
  else window.scrollTo({ top: y, behavior: env.reduced ? 'auto' : 'smooth' })
}

export const SECTION_IDS = ['home', 'about', 'vision', 'services', 'clients', 'contact']

// "Next section": inside a pinned story it first steps to the next concept, otherwise it goes to the next section.
export const nextSection = () => {
  const y = window.scrollY
  const story = STORIES.find((s) => s.st.isActive)
  if (story) {
    const p = (y - story.st.start) / (story.st.end - story.st.start)
    const i = Math.min(story.count - 1, Math.max(0, Math.floor(p * story.count)))
    if (i < story.count - 1) { scrollToY(story.st.start + ((i + 1.5) / story.count) * (story.st.end - story.st.start), 1.2); return }
  }
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id)
    if (!el) continue
    const top = el.getBoundingClientRect().top + y
    if (top > y + 24 && !(story && story.id === id)) { scrollToY(top); return }
  }
  scrollToY(document.documentElement.scrollHeight)
}

// Footer service links: scroll into the pinned Our Services section, to the step of that service (plain section scroll without pinning).
export const goService = (n) => (e) => {
  e.preventDefault()
  const s = STORIES.find((x) => x.id === 'services')
  if (s) scrollToY(s.st.start + ((n + 0.5) / s.count) * (s.st.end - s.st.start), 1.8)
  else scrollToId('services')
}

export const lockScroll = (lock) => {
  document.documentElement.classList.toggle('locked', lock)
  if (lenis) lock ? lenis.stop() : lenis.start()
}

// Click handler for in-page <a href="#id"> links.
export const goTo = (id) => (e) => { e.preventDefault(); scrollToId(id) }

export default function SmoothScroll() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const t = id && setTimeout(() => document.getElementById(id)?.scrollIntoView(), 100)
    if (env.reduced) return () => clearTimeout(t)
    lenis = new Lenis({ lerp: 0.1 })
    lenis.on('scroll', ScrollTrigger.update)
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { clearTimeout(t); window.removeEventListener('load', refresh); gsap.ticker.remove(tick); lenis.destroy(); lenis = null }
  }, [])
  return null
}
