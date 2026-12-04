import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { INTRO, STATS, STATS_ARE_PLACEHOLDER } from '../data/content'
import { env } from '../animations/state'
import usePinStory from '../animations/usePinStory'
gsap.registerPlugin(ScrollTrigger)

/*
  About. The section is pinned: the heading and the two paragraphs stay put while the wheel / trackpad steps through the five
  company concepts one by one (each gets 85 % of a screen of scrolling). Clicking a tab or a point on the 3D engine scrolls to
  the same step, so scrolling and clicking always show the same thing. The engine itself is the shared travelling engine
  (three/Scene.jsx) docked in the slot below.
*/
export default function About({ onChange }) {
  const ref = useRef(), pin = useRef(), stage = useRef()
  const [i, setI] = useState(0)
  const [inView, setInView] = useState(false)
  const cur = useRef(0)
  const set = useCallback((n) => { if (n !== cur.current) { cur.current = n; setI(n) } }, [])
  const go = usePinStory({
    section: ref, pin, count: STATS.length, vh: 85, slot: 'about',
    onProgress: (p) => set(Math.min(STATS.length - 1, Math.floor(p * STATS.length))),
  })
  const pick = useCallback((n) => { if (!go(n)) set(n) }, [go, set])

  useEffect(() => { onChange({ i, inView, pick }) }, [i, inView, onChange, pick])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(stage.current)
    return () => io.disconnect()
  }, [])

  // The heading and both paragraphs rise into place once, as the section arrives.
  useLayoutEffect(() => {
    if (env.reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.about-anim', { autoAlpha: 0, y: 34, duration: 1, stagger: 0.18, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true } })
    }, ref)
    return () => ctx.revert()
  }, [])

  const s = STATS[i]
  return (
    <section id="about" ref={ref} className="about" aria-labelledby="about-h">
      <div className="pin about-pin" ref={pin}>
        <div className="wrap about-head">
          <h2 id="about-h" className="display about-anim">What we <em>are</em></h2>
          <div className="about-copy">
            <p className="about-anim about-lede">{INTRO[0]}</p>
            <p className="about-anim">{INTRO[1]}</p>
          </div>
        </div>

        <div className="wrap bp" ref={stage}>
          <div className="bp-stage" data-engine="about" role="img" aria-label="3D exploded engine assembly with five highlighted points" />
          <div className="bp-panel" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={env.reduced ? false : { opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={env.reduced ? { opacity: 0 } : { opacity: 0, x: 50 }} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}>
                <p className="bp-no">0{i + 1} / 0{STATS.length}</p>
                <h3 className="bp-label">{s.label}</h3>
                <p className="bp-value">{s.num && <b>{s.num}</b>} {s.text}</p>
              </motion.div>
            </AnimatePresence>
            <div className="bp-bar" aria-hidden="true"><i style={{ width: ((i + 1) / STATS.length) * 100 + '%' }} /></div>
            {STATS_ARE_PLACEHOLDER && <p className="note">Figures are demonstration placeholders and will be updated.</p>}
          </div>
          <div className="bp-tabs" role="group" aria-label="Company highlights">
            {STATS.map((x, n) => (
              <button type="button" key={x.label} className={n === i ? 'on' : ''} aria-pressed={n === i} onClick={() => pick(n)}>
                <b>0{n + 1}</b><span>{x.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
