import Reveal from './Reveal'

export default function SectionHeading({ label, title, description, align = 'left', light = false }) {
  const isCenter = align === 'center'
  return (
    <div className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      <Reveal>
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium ${
            light
              ? 'border-white/15 bg-white/5 text-paper/80'
              : 'border-line bg-cream text-muted'
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-amber' : 'gradient-bg'}`} aria-hidden="true" />
          {label}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`mt-5 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em] ${
            light ? 'gradient-text-dark' : 'gradient-text-warm'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.14}>
          <p
            className={`mt-5 max-w-2xl text-[1.02rem] leading-relaxed ${
              isCenter ? 'mx-auto' : ''
            } ${light ? 'text-paper/65' : 'text-muted'}`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
