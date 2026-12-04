// Shared mutable scene state. GSAP tweens these numbers; React Three Fiber reads them every frame (no re-renders).
const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches
export const env = {
  mobile: mq('(max-width: 820px)') || mq('(pointer: coarse)'),
  reduced: mq('(prefers-reduced-motion: reduce)'),
}
export const S = {
  mx: 0, my: 0,                          // pointer, -1..1
  // Home – the engine stays on the right; a SEPARATE yellow ball falls onto the dot position of an "I"
  live: false,                           // hero engine is part of the scene
  eIn: 0.55, eyaw: 0,                    // engine entrance: scale 0.55 → 1, extra turn → 0
  hx: 0,                                 // the hero engine never explodes
  ballLive: false,                       // the ball exists
  bf: 1, bdx: 0, bdy: 0, bs: 1,          // flight progress (1 = start, 0 = landed), start offset in px, size boost
  bspin: 0, bbounce: 0, bsquash: 0,      // spin, bounce height (in ball diameters), impact squash
  // Home – three feature experiences (0 → 1 each, started one after another)
  f0: 0, f1: 0, f2: 0,
  // About
  ex: 0,                                 // exploded amount of the central engine
  // Services
  jigEx: 0, spin: 0, pop: 1, act: 0,     // exploded amount, extra turn, scale, per-service action (0 → 1 → 0)
  zoom: 0, hold: false,                  // hotspot zoom, hotspot pause
  // Contact
  cin: 0,                                // camera reveal 0 → 1
  // Travelling engine: name of the layout slot (data-engine="…") the single engine is currently flying to
  slot: 'home', tex: 0,
  svcOn: 0,                              // index of the selected service (0–3)
}
// Per-service model values (four services shown at once): exploded amount, action, size, extra turn and its target.
for (let i = 0; i < 4; i++) Object.assign(S, { ['ex' + i]: 0.55, ['act' + i]: 0, ['sc' + i]: 0.82, ['sp' + i]: 0, ['spt' + i]: 0 })

// Registry of pinned scroll stories (About, Vision/Mission, Services, Clients) – used by the footer's "next section" control.
export const STORIES = []
