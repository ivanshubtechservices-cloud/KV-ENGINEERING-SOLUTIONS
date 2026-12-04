import { Download } from 'lucide-react'

export default function BrochureButton({ className = '' }) {
  return (
    <a
      href="/KV-Engineering-Brochure.pdf"
      download="KV-Engineering-Solution-Brochure.pdf"
      className={`btn ${className}`}
      style={{ cursor: 'pointer' }}
      aria-label="Download KV Engineering Solution brochure"
    >
      Download Brochure
      <Download size={18} aria-hidden="true" />
    </a>
  )
}
