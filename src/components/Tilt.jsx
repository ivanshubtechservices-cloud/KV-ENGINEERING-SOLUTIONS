import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// Controlled 3D tilt that follows the mouse. Touch and reduced-motion users get a flat card.
export default function Tilt({ max = 7, className = '', children }) {
  const ref = useRef()
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 18 }), sy = useSpring(y, { stiffness: 180, damping: 18 })
  const rx = useTransform(sy, [-0.5, 0.5], [max, -max]), ry = useTransform(sx, [-0.5, 0.5], [-max, max])
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <div className="tilt">
      <motion.div ref={ref} className={className} style={{ rotateX: rx, rotateY: ry }} onPointerMove={move} onPointerLeave={leave}>
        {children}
      </motion.div>
    </div>
  )
}
