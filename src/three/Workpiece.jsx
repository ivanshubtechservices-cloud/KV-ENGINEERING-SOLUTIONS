import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { S, env } from '../animations/state'
import { Box, Cyl } from './parts'

const sm = (x) => x * x * (3 - 2 * x)
const clamp01 = (x) => Math.min(1, Math.max(0, x))

// Preserved from the previous Manufacturing section. Not mounted in the four-section site.
// A billet that is machined into a drilled plate while the camera tracks it (Manufacturing section).
export default function Workpiece() {
  const g = useRef(), b = useRef(), h = useRef()
  useFrame(({ clock }) => {
    g.current.visible = S.wpS > 0.01
    g.current.scale.setScalar(Math.max(S.wpS, 0.001))
    g.current.position.set((S.proc - 0.5) * 7, -0.2, 0)
    g.current.rotation.y = 0.5 + (env.reduced ? 0 : clock.elapsedTime * 0.3)
    b.current.scale.set(1, 1 - 0.6 * sm(clamp01(S.proc * 2)), 1)
    h.current.scale.set(1, clamp01((S.proc - 0.45) * 4) + 0.001, 1)
  })
  return (
    <group ref={g}>
      <group ref={b}><Box s={[1.4, 0.6, 1]} /></group>
      <group ref={h} position={[0, 0.2, 0]}>
        {[[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]].map(([x, z], i) => <Cyl key={i} r={0.09} h={0.5} p={[x, 0, z]} m="black" />)}
      </group>
    </group>
  )
}

