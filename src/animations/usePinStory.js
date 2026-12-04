import { useCallback, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { S, STORIES, env } from './state'
import { scrollToY } from '../components/SmoothScroll'
gsap.registerPlugin(ScrollTrigger)

/*
  A pinned scroll story. The `pin` element stays on screen while the wheel / trackpad moves the progress from 0 to 1;
  the page keeps its normal scroll speed (no scroll hijacking), it just takes `vh` % of a screen of scrolling per step.
    section    : ref of the <section id="…"> that wraps the pinned element
    pin        : ref of the element that is pinned
    count      : number of steps (concepts) in the story
    slot       : name of the engine slot, or a function (progress → name) while the story is on screen
    onProgress : called with progress 0..1 while pinned
  Returns go(n): scrolls (smoothly) to the middle of step n – used by clicks, so click and scroll always agree.
*/
export default function usePinStory({ section, pin, count, vh = 100, slot, onProgress }) {
  const st = useRef(null)
  const cb = useRef(onProgress); cb.current = onProgress
  const sl = useRef(slot); sl.current = slot

  useLayoutEffect(() => {
    if (env.reduced || !section.current || !pin.current) return
    const id = section.current.id
    const pick = (p) => (typeof sl.current === 'function' ? sl.current(p) : sl.current)
    let entry
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section.current, start: 'top 70%', end: 'bottom 30%',
        onEnter: () => { S.slot = pick(0) }, onEnterBack: () => { S.slot = pick(1) },
      })
      st.current = ScrollTrigger.create({
        trigger: pin.current, start: 'top top', end: () => '+=' + Math.round(window.innerHeight * (vh / 100) * count),
        pin: true, pinSpacing: true, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => { S.slot = pick(self.progress); cb.current(self.progress) },
      })
      entry = { id, st: st.current, count }
      STORIES.push(entry)
    }, section)
    return () => { ctx.revert(); const k = STORIES.indexOf(entry); if (k >= 0) STORIES.splice(k, 1); st.current = null }
  }, [count, vh, section, pin])

  return useCallback((n) => {
    const t = st.current
    if (!t) return false
    scrollToY(t.start + ((n + 0.5) / count) * (t.end - t.start), 1.5)
    return true
  }, [count])
}
