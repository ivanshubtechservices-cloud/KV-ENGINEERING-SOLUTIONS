import { useRef, useState } from 'react'
import { VISION, MISSION } from '../data/content'
import { env } from '../animations/state'
import usePinStory from '../animations/usePinStory'
import Tilt from '../components/Tilt'

// Metal plate whose two shutters slide apart to show the text. `show` is driven by scroll; the corner button can also close / open it.
function Plate({ title, text, tag, show }) {
  const [shut, setShut] = useState(false)
  const open = show && !shut
  return (
    <Tilt className="plate-tilt" max={3}>
      <article className={'plate' + (open ? ' open' : '')}>
        <span className="plate-no" aria-hidden="true">{tag}</span>
        <h3>{title}</h3>
        <p className="plate-text">{text}</p>
        <span className="shutter top" aria-hidden="true" />
        <span className="shutter bot" aria-hidden="true" />
        <button type="button" className="plate-btn" aria-expanded={open} aria-label={(open ? 'Close ' : 'Open ') + title} onClick={() => setShut(open)}><i /></button>
      </article>
    </Tilt>
  )
}

/*
  Vision and Mission – one pinned screen, two steps. Scrolling shows the whole Vision first (the first half of the pin), then the
  plates swap and the whole Mission is shown (second half). No click is needed; the two tabs just scroll to the same steps.
  The engine glides across to the empty side each time.
*/
export default function Vision() {
  const ref = useRef(), pin = useRef()
  const [phase, setPhase] = useState(0)
  const go = usePinStory({
    section: ref, pin, count: 2, vh: 110,
    slot: (p) => (p < 0.5 ? 'vision' : 'mission'),
    onProgress: (p) => setPhase(p < 0.5 ? 0 : 1),
  })
  const stat = env.reduced // reduced motion: both plates are shown, stacked, nothing is pinned
  return (
    <section id="vision" ref={ref} className={'vm' + (stat ? ' static' : '')} aria-label="Vision and mission">
      <div className="pin vm-pin" ref={pin}>
        <div className="wrap vm-grid">
          <div className={'vm-cell a' + (stat || phase === 0 ? ' on' : '')}>
            <Plate title="Our Vision" text={VISION} tag="V" show={stat || phase === 0} />
          </div>
          <div className={'vm-cell b' + (stat || phase === 1 ? ' on' : '')}>
            <Plate title="Our Mission" text={MISSION} tag="M" show={stat || phase === 1} />
          </div>
          <div className="vm-slot a" data-engine="vision" aria-hidden="true" />
          <div className="vm-slot b" data-engine="mission" aria-hidden="true" />
        </div>
        {!stat && (
          <div className="wrap vm-tabs" role="group" aria-label="Vision and mission">
            {['Vision', 'Mission'].map((t, n) => (
              <button type="button" key={t} className={phase === n ? 'on' : ''} aria-pressed={phase === n} onClick={() => go(n)}><b>0{n + 1}</b><span>{t}</span></button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
