import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { COMPANY } from '../data/content'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Reveal from '../components/Reveal'
import LogoCircle from '../components/LogoCircle'
import { S, env } from '../animations/state'
gsap.registerPlugin(ScrollTrigger)

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT // optional, e.g. a Formspree URL. See README.
const FAIL = { t: 'err', m: 'The message could not be sent. Please call or email us directly.' }

export default function Contact() {
  const [st, setSt] = useState(null)
  const ref = useRef(), cta = useRef(), under = useRef()

  // Yellow backdrop of the contact banner. It sits BEHIND the fixed 3D canvas (a plain background on the section would hide the 3D
  // engine and gears), so it is placed on the document and kept aligned to the banner.
  useEffect(() => {
    const place = () => {
      if (!cta.current || !under.current) return
      const r = cta.current.getBoundingClientRect()
      under.current.style.top = r.top + window.scrollY + 'px'
      under.current.style.height = r.height + 'px'
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(document.body); ro.observe(cta.current)
    ScrollTrigger.addEventListener('refresh', place)
    window.addEventListener('resize', place)
    window.addEventListener('load', place)
    const t = setTimeout(place, 1200)
    return () => { clearTimeout(t); ro.disconnect(); ScrollTrigger.removeEventListener('refresh', place); window.removeEventListener('resize', place); window.removeEventListener('load', place) }
  }, [])

  // The 3D CTA background tilts up and comes forward as the section arrives; and the shared travelling engine docks in the CTA slot while Contact is on screen.
  useLayoutEffect(() => {
    ScrollTrigger.create({ trigger: ref.current, start: 'top 70%', end: 'bottom bottom', onToggle: (t) => { if (t.isActive) S.slot = 'contact' } })
    if (env.reduced) { S.cin = 1; return }
    const ctx = gsap.context(() => {
      gsap.fromTo(S, { cin: 0.001 }, { cin: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'top 15%', scrub: 1.2 } })
    }, ref)
    return () => ctx.revert()
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget // keep a reference: currentTarget is empty after an await
    const f = Object.fromEntries(new FormData(form))
    if (ENDPOINT) {
      setSt({ t: 'info', m: 'Sending…' })
      try {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
        setSt(r.ok ? { t: 'ok', m: 'Message sent. We will get back to you.' } : FAIL)
        if (r.ok) form.reset()
      } catch { setSt(FAIL) }
      return
    }
    const body = `Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\n\n${f.message}`
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent('Enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
    setSt({ t: 'info', m: 'Your email app should open with this message ready. It is sent only when you press Send there.' })
  }

  return (
    <section id="contact" ref={ref} className="contact" aria-labelledby="contact-h">
      {createPortal(<div className="cta-underlay" ref={under} aria-hidden="true" />, document.body)}
      <div className="cta" ref={cta}>
        <div className="cta-bg" data-anchor="ctabg" aria-hidden="true" />
        <div className="cta-scrim" aria-hidden="true" />
        <div className="wrap cta-grid">
          <Reveal className="cta-copy">
            <h2 id="contact-h" className="display">Let’s build your <em>fixture</em></h2>
            <p className="company">{COMPANY.name}</p>
            <p className="lead">Send us your drawing and the part you need to hold, drill, weld or assemble.</p>
            <ul className="info">
              <li><a href={COMPANY.phoneHref}><Phone aria-hidden="true" /><span><small>Phone</small>{COMPANY.phone}</span></a></li>
              <li><a href={'mailto:' + COMPANY.email}><Mail aria-hidden="true" /><span><small>Email</small>{COMPANY.email}</span></a></li>
              <li><a href={COMPANY.mapLink} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /><span><small>Address</small>{COMPANY.address}</span></a></li>
            </ul>
            <div className="actions">
              <a className="btn" href={COMPANY.phoneHref}><Phone size={18} aria-hidden="true" /> Call for a quote</a>
              <a className="btn btn-wa" href={COMPANY.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp</a>
            </div>
          </Reveal>
          <Reveal className="cta-side" x={40}>
            <LogoCircle as="figure" className="medal" />
            <div className="cta-engine" data-engine="contact" aria-hidden="true" />
          </Reveal>
        </div>
      </div>

      <div className="enq">
        <div className="wrap enq-grid">
          <Reveal as="form" className="enq-card enq-form" onSubmit={submit} amount={0.2}>
            <h3 className="enq-title">Send an Enquiry</h3>
            <label>Name<input name="name" required autoComplete="name" /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
            <label className="full">Email<input name="email" type="email" required autoComplete="email" /></label>
            <label className="full">Message<textarea name="message" rows="5" required /></label>
            <button className="btn btn-dark full" type="submit"><Send size={18} aria-hidden="true" /> Send Enquiry</button>
            {st && <p className={'form-status full ' + st.t} role="status">{st.m}</p>}
          </Reveal>

          <Reveal as="div" className="enq-card enq-map" amount={0.2} delay={0.12}>
            <iframe
              title="Map showing KV Engineering Solution, Thirumullaivoyil"
              src="https://www.google.com/maps?q=Vellanur%2C+Thirumullaivoyil%2C+Thiruvallur%2C+Tamil+Nadu+600062&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div className="enq-location-details">
              <h3 className="enq-title">Our Location</h3>

              <p className="enq-addr">
                <MapPin size={18} aria-hidden="true" />
                <span>
                  Thirumalai Nagar, Vellanur,<br />
                  Thirumullaivoyil, Thiruvallur,<br />
                  Tamil Nadu - 600062
                </span>
              </p>

              <a className="text-link" href="tel:+918838056407">
                +91 8838056407
              </a>

              <a className="text-link" href="mailto:kvengineeringsolution20@gmail.com">
                kvengineeringsolution20@gmail.com
              </a>

              <a
                className="text-link"
                href="https://www.google.com/maps?q=Vellanur%2C+Thirumullaivoyil%2C+Thiruvallur%2C+Tamil+Nadu+600062"
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}
