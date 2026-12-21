import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 170, damping: 22, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 170, damping: 22, mass: 0.4 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    setEnabled(true)

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target
      const interactive =
        target instanceof Element &&
        !!target.closest('a, button, input, textarea, [data-cursor="hover"]')
      setActive(interactive)
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true">
      <motion.div className="cursor-dot" style={{ x, y }} />
      <motion.div
        className={`cursor-ring ${active ? 'is-active' : ''}`}
        style={{ x: ringX, y: ringY }}
      />
    </div>
  )
}
