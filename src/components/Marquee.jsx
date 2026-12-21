import { Sparkle } from 'lucide-react'
import { marqueeItems } from '../data/profile'

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="relative overflow-hidden border-y border-ink bg-ink py-4 text-paper">
      <div className="flex w-max animate-marquee items-center gap-8">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8">
            <span className="whitespace-nowrap font-display text-[0.95rem] font-medium tracking-tight text-paper/90">
              {item}
            </span>
            <Sparkle className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}
