import { motion } from 'framer-motion'

// Entrance animation that runs once, when the element scrolls into view.
export default function Reveal({ as = 'div', x = 0, y = 32, delay = 0, amount = 0.35, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }} {...rest}>
      {children}
    </Tag>
  )
}
