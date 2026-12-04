import { ChevronUp, ChevronDown } from 'lucide-react'
import { goTo, nextSection } from './SmoothScroll'

// The only two scroll controls on the site. Fixed to the viewport (bottom-right), always visible, never animated or moved.
export default function ScrollControls() {
  return (
    <div className="scroll-ctrl" role="group" aria-label="Page scrolling">
      <button type="button" onClick={goTo('home')} aria-label="Scroll up to the top"><ChevronUp aria-hidden="true" /></button>
      <button type="button" onClick={nextSection} aria-label="Scroll down to the next section"><ChevronDown aria-hidden="true" /></button>
    </div>
  )
}
