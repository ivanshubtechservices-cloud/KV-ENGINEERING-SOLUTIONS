// Text in which every letter "I" carries a dot that falls from the top of the screen and bounces into place.
// `slot` is the number of the "I" (counting I's only) whose dot is NOT drawn: an empty, measured landing target
// (data-ball-target) takes its place. The separate 3D ball in the canvas is anchored to that element every frame,
// so it lands on the real rendered position of the dot at any screen size.
export default function FallingText({ text, slot = -1 }) {
  let n = -1
  return text.split(' ').map((word, w) => (
    <span key={w}>
      {w > 0 && ' '}
      <span className="nowrap">
        {word.split('').map((c, i) => {
          if (c !== 'I') return c
          n += 1
          return n === slot
            ? <span className="iw" key={i} data-ball-slot>I<i className="ball-target" data-ball-target aria-hidden="true" /><i className="land-ring" aria-hidden="true" /></span>
            : <span className="iw" key={i}>I<i className="dot" aria-hidden="true" /></span>
        })}
      </span>
    </span>
  ))
}
