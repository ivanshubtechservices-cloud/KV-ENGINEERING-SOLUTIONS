import { Mail, MapPin } from 'lucide-react'
import { COMPANY, SERVICES } from '../data/content'
import { goTo, goService } from './SmoothScroll'

// Yellow footer: company details · Our Services · one quick link, then the copyright line.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap ft-main">
        <div className="ft-col">
          <h2 className="ft-brand">KV Engineering Solution</h2>
          <p className="ft-tag">Precision Engineering</p>
          <ul className="ft-details">
            <li><a href={'mailto:' + COMPANY.email}><Mail size={18} aria-hidden="true" /><span>{COMPANY.email}</span></a></li>
            <li><MapPin size={18} aria-hidden="true" /><span>{COMPANY.address}</span></li>
          </ul>
        </div>
        <nav className="ft-col" aria-labelledby="ft-services-h">
          <h2 className="ft-title" id="ft-services-h">Our Services</h2>
          <ul className="ft-links">
            {SERVICES.map((s, n) => <li key={s.id}><a href="#services" onClick={goService(n)}>{s.n}</a></li>)}
          </ul>
        </nav>

        <nav className="ft-col" aria-labelledby="ft-quick-h">
          <h2 className="ft-title" id="ft-quick-h">Quick Links</h2>
          <ul className="ft-links">
            <li>
              <a href="#contact" onClick={goTo('contact')}>Contact Us</a>
            </li>
            <li>
              <a href="#terms" onClick={goTo('terms')}>Terms & Conditions</a>
            </li>
            <li>
              <a href="#privacy" onClick={goTo('privacy')}>Privacy Policy</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="ft-base">
        <div className="wrap ft-base-in">
          <p>© 2026 KV Engineering Solution. All rights reserved.</p>
          <p className="ft-credit">Website Designed &amp; Developed by IVANSHUB.COM</p>
        </div>
      </div>
    </footer>
  )
}
