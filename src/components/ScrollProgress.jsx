import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 })

  return (
    <motion.div
      className="gradient-bg fixed inset-x-0 top-0 z-[110] h-[3px] origin-left"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}
