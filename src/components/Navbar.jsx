import { useCallback, useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { COMPANY } from '../data/content'
import LogoCircle from './LogoCircle'
import { goTo } from './SmoothScroll'

const LINKS = [['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['contact', 'Contact']]
// Sections that have no link of their own light up the link of the group they belong to.
const GROUP = { home: 'home', about: 'about', vision: 'about', services: 'services', clients: 'services', contact: 'contact' }

// Brand left, section links in the middle, phone action right. On phones / small tablets the links move into an animated menu.
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      setScrolled(window.scrollY > 10)
      let cur = 'home'
      for (const id of Object.keys(GROUP)) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) cur = id
      }
      setActive(GROUP[cur])
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    if (!open) return
    const key = (e) => { if (e.key === 'Escape') setOpen(false) }
    const wide = () => { if (window.innerWidth > 960) setOpen(false) }
    window.addEventListener('keydown', key)
    window.addEventListener('resize', wide)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('resize', wide) }
  }, [open])

  const go = useCallback((id) => { const h = goTo(id); return (e) => { setOpen(false); h(e) } }, [])

  return (
    <header className={'nav' + (scrolled || open ? ' solid' : '')}>
      <a className="brand" href="#home" onClick={go('home')} aria-label="K V Engineering – back to the top">
        <LogoCircle className="brand-circle" alt="K.V. Engineering Solution" />
      </a>

      <nav className="nav-links" aria-label="Main">
        {LINKS.map(([id, label]) => (
          <a key={id} href={'#' + id} className={active === id ? 'on' : ''} aria-current={active === id ? 'location' : undefined} onClick={go(id)}>{label}</a>
        ))}
      </nav>

      <div className="nav-end">
        <a className="btn btn-sm nav-cta" href={COMPANY.phoneHref} aria-label={'Call ' + COMPANY.phone}><Phone size={15} aria-hidden="true" /> <span>{COMPANY.phone}</span></a>
        <button type="button" className={'burger' + (open ? ' open' : '')} aria-expanded={open} aria-controls="nav-drawer" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <i /><i /><i />
        </button>
      </div>

      <div id="nav-drawer" className={'drawer' + (open ? ' open' : '')} aria-hidden={!open}>
        <nav aria-label="Menu">
          {LINKS.map(([id, label], n) => (
            <a key={id} href={'#' + id} tabIndex={open ? 0 : -1} className={active === id ? 'on' : ''} style={{ '--i': n }} onClick={go(id)}><b>0{n + 1}</b>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
