import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function Preloader() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(!reduce)
  const [leaving, setLeaving] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reduce) return
    const start = Date.now()
    const duration = 1200
    let hideTimer = 0
    const timer = window.setInterval(() => {
      const progress = Math.min(1, (Date.now() - start) / duration)
      setCount(Math.round(progress * 100))
      if (progress >= 1) {
        window.clearInterval(timer)
        setLeaving(true)
        hideTimer = window.setTimeout(() => setVisible(false), 650)
      }
    }, 30)
    return () => {
      window.clearInterval(timer)
      window.clearTimeout(hideTimer)
    }
  }, [reduce])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col justify-between bg-ink px-6 py-8 text-paper transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] sm:px-10 sm:py-10 ${
        leaving ? '-translate-y-full' : 'translate-y-0'
      }`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between text-sm text-paper/60">
        <span className="font-display text-lg font-semibold tracking-tight text-paper">
          Devendra<span className="gradient-text-warm">.</span>
        </span>
        <span>Portfolio 2026</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <p className="font-display text-[clamp(2.6rem,8vw,7rem)] font-bold leading-[0.9] tracking-[-0.04em]">
          <span className="gradient-text-dark">AI/ML</span>
          <br />
          <span className="gradient-text-dark">Engineer</span>
        </p>
        <span className="font-display text-[clamp(2rem,5vw,4rem)] font-medium tabular-nums text-paper/80">
          {count}
        </span>
      </div>
      <div className="h-px w-full overflow-hidden bg-paper/15">
        <div
          className="gradient-bg h-full transition-[width] duration-100 ease-linear"
          style={{ width: `${count}%` }}
        />
      </div>
    </div>
  )
}
