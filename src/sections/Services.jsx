import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SERVICES, JIGS, INDUSTRIAL_HOT } from '../data/content'
import { S, env } from '../animations/state'
import usePinStory from '../animations/usePinStory'
import { goTo } from '../components/SmoothScroll'
import Tilt from '../components/Tilt'

const hotsOf = (m) => (m === 'industrial' ? INDUSTRIAL_HOT : JIGS[m].hot)

/*
  Our Services. Four real-time 3D models are shown side by side (their geometry is drawn by the shared canvas in three/Scene.jsx,
  each inside the empty stage of its card). The section is pinned: the wheel / trackpad walks through the four services one by
  one (110 % of a screen of scrolling each) – the selected model assembles, turns and performs its action while its text appears.
  Clicking a model selects that service (and spins it); clicking the selected model opens its detailed information.
*/
export default function Services({ onChange }) {
  const ref = useRef(), pin = useRef(), list = useRef()
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const [inView, setInView] = useState(false)
  const cur = useRef(0)
  const set = useCallback((n) => { if (n !== cur.current) { cur.current = n; setI(n); setOpen(false) } }, [])
  const go = usePinStory({
    section: ref, pin, count: SERVICES.length, vh: 110, slot: 'services',
    onProgress: (p) => set(Math.min(SERVICES.length - 1, Math.floor(p * SERVICES.length))),
  })

  useEffect(() => { S.svcOn = i; onChange({ i, inView }) }, [i, inView, onChange])
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(list.current)
    return () => io.disconnect()
  }, [])

  const choose = (n) => {
    S['spt' + n] += Math.PI * 1.5 // the clicked model answers with a turn
    if (n === i) { setOpen((o) => !o); return }
    if (!go(n)) set(n)
  }

  const s = SERVICES[i]
  return (
    <section id="services" ref={ref} className="services" aria-labelledby="svc-h">
      <div className="pin svc-pin" ref={pin}>
        <div className="wrap svc-wrap">
          <header className="svc-head">
            <div>
              <h2 id="svc-h">Our <em>services</em></h2>
              <p>Jigs and fixtures manufacturing, precision tooling and industrial engineering solutions.</p>
            </div>
            <div className="svc-engine" data-engine="services" aria-hidden="true" />
          </header>

          <ul className="svc-cards" ref={list}>
            {SERVICES.map((x, n) => (
              <motion.li key={x.id} initial={env.reduced ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: n * 0.1, ease: [0.2, 0.7, 0.2, 1] }}>
                <Tilt className="svc-tilt" max={2.5}>
                  <button type="button" className={'svc-card' + (n === i ? ' on' : '')} aria-pressed={n === i} aria-label={x.n + (n === i ? ' – click for details' : ' – click to select')} onClick={() => choose(n)}>
                    <span className="svc-card-no">0{n + 1}</span>
                    <span className="svc-card-stage" data-anchor={'svc' + n} />
                    <span className="svc-card-name">{x.short}</span>
                  </button>
                </Tilt>
              </motion.li>
            ))}
          </ul>

          <div className="svc-panel" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.article key={s.id} id={'service-' + s.id} initial={env.reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={env.reduced ? { opacity: 0 } : { opacity: 0, y: -16 }} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}>
                <div className="svc-panel-main">
                  <p className="svc-panel-no">0{i + 1} / 0{SERVICES.length}</p>
                  <h3>{s.n}</h3>
                  <p className="svc-panel-d">{s.d}</p>
                </div>
                <div className="svc-panel-side">
                  <ul className="svc-tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  {open
                    ? <dl className="svc-detail">{hotsOf(s.models[0]).map((h) => <div key={h.t}><dt>{h.t}</dt><dd>{h.d}</dd></div>)}</dl>
                    : <p className="svc-hint">Click the model for details</p>}
                  <a className="text-link" href="#contact" onClick={goTo('contact')}>Discuss your requirement <ArrowRight size={16} aria-hidden="true" /></a>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
          <p className="note svc-note">3D models are illustrative. Click the yellow points on the selected model to inspect a part.</p>
        </div>
      </div>
    </section>
  )
}
