import { useEffect, useRef } from 'react'

// The only scroll indicator: a very thin yellow line at the top of the page (no text, no percentage).
export default function ScrollProgress() {
  const r = useRef()
  useEffect(() => {
    let raf = 0
    const set = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      r.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(set) }
    set()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  return <div className="progress" ref={r} aria-hidden="true" />
}
