import { Sparkle } from 'lucide-react'
import { marqueeItems } from '../data/profile'

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="gradient-bg relative overflow-hidden py-4 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,14,24,0.25),transparent_25%,transparent_75%,rgba(10,14,24,0.25))]" aria-hidden="true" />
      <div className="relative flex w-max animate-marquee items-center gap-8">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8">
            <span className="whitespace-nowrap font-display text-[0.95rem] font-semibold tracking-tight text-white">
              {item}
            </span>
            <Sparkle className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-ink/25 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-ink/25 to-transparent" aria-hidden="true" />
    </div>
  )
}
