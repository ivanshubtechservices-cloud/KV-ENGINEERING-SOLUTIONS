import { useRef, useState } from 'react'
import { CLIENTS, CLIENTS_ARE_PLACEHOLDER } from '../data/content'
import { env } from '../animations/state'
import usePinStory from '../animations/usePinStory'
import Tilt from '../components/Tilt'

/*
  Our Clients. Pinned: each wheel / trackpad step turns the next client plate up into view (55 % of a screen of scrolling each),
  so all of them appear one by one without clicking. A click on a plate opens its detail line.
  ALL SIX ENTRIES ARE DEMO PLACEHOLDERS (see CLIENTS in data/content.js) and are labelled "Demo" on screen.
*/
export default function Clients() {
  const ref = useRef(), pin = useRef()
  const [shown, setShown] = useState(1)
  const [sel, setSel] = useState(null)
  const go = usePinStory({
    section: ref, pin, count: CLIENTS.length, vh: 55, slot: 'clients',
    onProgress: (p) => setShown(Math.min(CLIENTS.length, Math.floor(p * CLIENTS.length) + 1)),
  })
  const all = env.reduced
  return (
    <section id="clients" ref={ref} className="clients" aria-labelledby="cl-h">
      <div className="pin cl-pin" ref={pin}>
        <div className="wrap cl-wrap">
          <div className="cl-left">
            <p className="eyebrow">Trusted by industry</p>
            <h2 id="cl-h" className="cl-title">Our <em>clients</em></h2>
            {CLIENTS_ARE_PLACEHOLDER && <p className="cl-flag"><b>Demo entries</b> The six client names and logos below are dummy examples, not real or verified customers of K.V. Engineering Solution.</p>}
            <p className="cl-count" aria-live="polite">{String(all ? CLIENTS.length : shown).padStart(2, '0')} / {String(CLIENTS.length).padStart(2, '0')}</p>
            <div className="cl-engine" data-engine="clients" aria-hidden="true" />
          </div>
          <ul className="cl-grid">
            {CLIENTS.map((c, n) => {
              const on = all || n < shown
              return (
                <li key={c.id} className={'cl-item' + (on ? ' in' : '') + (!all && n === shown - 1 ? ' latest' : '')}>
                  <Tilt className="cl-tilt" max={6}>
                    <button type="button" className={'cl-card' + (sel === c.id ? ' open' : '')} tabIndex={on ? 0 : -1} aria-expanded={sel === c.id} onClick={() => setSel(sel === c.id ? null : c.id)}>
                      <span className="cl-tag">{CLIENTS_ARE_PLACEHOLDER ? 'Demo client' : 'Client'} · 0{n + 1}</span>
                      <span className="cl-logo"><img src={c.logo} width="120" height="120" alt={(CLIENTS_ARE_PLACEHOLDER ? 'Demo logo symbol for ' : '') + c.name} loading="lazy" decoding="async" /></span>
                      <span className="cl-name">{c.name}</span>
                      <span className="cl-sector">{c.sector}</span>
                      <span className="cl-note">{c.note}</span>
                    </button>
                  </Tilt>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
