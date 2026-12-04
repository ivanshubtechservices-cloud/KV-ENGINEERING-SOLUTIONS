import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HERO, ASSETS } from '../data/content'
import { S, env } from '../animations/state'
import { goTo } from '../components/SmoothScroll'
gsap.registerPlugin(ScrollTrigger)
import FallingText from '../components/FallingText'
import BrochureButton from '../components/BrochureButton'

const BALL_SLOT = 0 // the "I" of SOLUTIONS (…T-I-O…) loses its dot; the ball becomes that dot

/*
  Home. TWO different 3D objects:
    1. the large engine – always on the right (anchor data-engine="home"), idles, never moves to the title
    2. the small yellow metallic ball – falls from above the screen onto the dot position of the "I"
  The ball timeline is built once, when the page is ready (`go` flips to true once), so scrolling or re-rendering
  never restarts it. Debug: open the site with ?debug and use window.__heroTl in the console.
*/
export default function Hero({ go, gl }) {
  const ref = useRef()
  const [video, setVideo] = useState(true)
  const [onHero, setOnHero] = useState(true)

  // The optional background video is fixed behind the 3D canvas, and shown only while Home is on screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnHero(e.isIntersecting), { threshold: 0.1 })
    io.observe(ref.current.querySelector('.hero'))
    return () => io.disconnect()
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(ref.current)
      // While Home is on screen the shared travelling engine docks in this section's slot.
      ScrollTrigger.create({ trigger: ref.current, start: 'top bottom', end: 'bottom 65%', onToggle: (t) => { if (t.isActive) S.slot = 'home' } })
      const dots = q('.dot'), late = q('.reveal'), slot = q('[data-ball-slot]')[0], target = q('[data-ball-target]')[0]
      if (env.reduced) { Object.assign(S, { live: true, eIn: 1, eyaw: 0, ballLive: !!target, bf: 0, bs: 0, bbounce: 0, bsquash: 0 }); return }
      gsap.set(dots, { autoAlpha: 0 })
      gsap.set(late, { autoAlpha: 0 })
      if (!go) return

      const tl = gsap.timeline()
      const dropDot = (dot, at) => {
        const from = -(dot.getBoundingClientRect().top + 60)
        tl.set(dot, { autoAlpha: 1, y: from, transformOrigin: '50% 100%' }, at)
          .to(dot, { y: 0, duration: 0.7, ease: 'power2.in' }, at)
          .to(dot, { scaleY: 0.55, scaleX: 1.4, duration: 0.07 })
          .to(dot, { y: -22, scaleY: 1.1, scaleX: 0.94, duration: 0.2, ease: 'power2.out' })
          .to(dot, { y: 0, duration: 0.18, ease: 'power2.in' })
          .to(dot, { scaleY: 1, scaleX: 1, duration: 0.1 })
      }

      // 1. The engine arrives first and stays on the right.
      Object.assign(S, { live: true, eIn: 0.55, eyaw: -2.4 })
      tl.to(S, { eIn: 1, duration: 1.8, ease: 'power3.out' }, 0.1)
        .to(S, { eyaw: 0, duration: 2.2, ease: 'power3.out' }, 0.1)

      let hit = 2.6
      if (target) {
        // 2. The ball: starts above the visible screen, falls onto the measured dot position, bounces and rests.
        const d = target.getBoundingClientRect().width
        const r = target.getBoundingClientRect()
        const T = 1.35, at = 0.9
        hit = at + T
        Object.assign(S, { ballLive: true, bf: 1, bs: 1, bdx: -window.innerWidth * 0.05, bdy: -(r.top + d * 4 + 120), bspin: 14, bbounce: 0, bsquash: 0 })
        tl.to(S, { bf: 0, duration: T, ease: 'power2.in' }, at)                       // falls with weight: speeds up
          .to(S, { bs: 0, duration: T, ease: 'power1.out' }, at)                      // shrinks from close-up to the size of a dot
          .to(S, { bspin: 0, duration: T + 0.6, ease: 'power2.out' }, at)             // natural spin, slowing down
          .to(S, { bsquash: 1, duration: 0.06, ease: 'power2.out' }, hit)             // impact squash
          .to(S, { bsquash: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' }, hit + 0.06)
          .to(S, { bbounce: 0.85, duration: 0.2, ease: 'power2.out' }, hit + 0.03)    // bounce 1
          .to(S, { bbounce: 0, duration: 0.22, ease: 'power2.in' }, hit + 0.23)
          .to(S, { bbounce: 0.25, duration: 0.11, ease: 'power2.out' }, hit + 0.47)   // bounce 2
          .to(S, { bbounce: 0, duration: 0.12, ease: 'power2.in' }, hit + 0.58)
          .to(S, { bbounce: 0.07, duration: 0.06, ease: 'power2.out' }, hit + 0.72)   // bounce 3 (settles)
          .to(S, { bbounce: 0, duration: 0.07, ease: 'power2.in' }, hit + 0.78)
        if (slot) {
          tl.to(slot, { y: 4, duration: 0.07, ease: 'power2.out' }, hit)             // the letter takes the hit
            .to(slot, { y: 0, duration: 0.6, ease: 'elastic.out(1, 0.35)' }, hit + 0.07)
            .fromTo(q('.land-ring'), { autoAlpha: 0.9, scale: 0.3 }, { autoAlpha: 0, scale: 2.4, duration: 0.55, ease: 'power2.out' }, hit)
        }
      }

      tl.fromTo(late, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.16, ease: 'power3.out' }, hit + 0.5)
      dots.forEach((dot, i) => dropDot(dot, hit + 0.6 + i * 0.25))
      if (new URLSearchParams(window.location.search).has('debug')) window.__heroTl = tl
    }, ref)
    return () => ctx.revert()
  }, [go])

  return (
    <section id="home" ref={ref} className="home" aria-label="Home">
      <div className="hero">
        {video && createPortal(
          <video className={'bg-video' + (onHero ? ' on' : '')} src={ASSETS.heroVideo} autoPlay={!env.reduced} muted loop playsInline preload="metadata" aria-hidden="true"
            onLoadedData={(e) => e.currentTarget.classList.add('loaded')} onError={() => setVideo(false)} />,
          document.body,
        )}
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title" aria-label="KV SOLUTIONS">
              <span className="t-kv" aria-hidden="true">
                <span className="kv-row"><span className="kv-plate"><span className="kv-mark" data-text="KV">KV</span></span><span className="kv-rule" /></span>
                <span className="kv-cap">Jigs · Fixtures · Tooling</span>
              </span>
              <span className="t-eng"><FallingText text="ENGINEERING" slot={gl ? BALL_SLOT : -1} /></span>
              <span className="t-eng" aria-hidden="true"><FallingText text="SOLUTIONS" slot={gl ? BALL_SLOT : -1} /></span>
            </h1>
            <p className="hero-tag reveal">{HERO.tag[0]} <em>{HERO.tag[1]}</em></p>
            <p className="hero-sub reveal">{HERO.sub}</p>
            <div className="hero-actions">
              <a className="btn reveal" href="#services" onClick={goTo('services')}>{HERO.cta} <ArrowRight size={18} aria-hidden="true" /></a>
              <BrochureButton className="reveal" />
            </div>
          </div>
          <div className="stage-3d hero-stage" data-engine="home" role="img" aria-label="3D industrial engine" />
        </div>
      </div>
    </section>
  )
}
