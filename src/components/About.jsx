import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { ArrowUpRight, Brain, Download, LayoutTemplate, MapPin, Server } from 'lucide-react'
import { aboutHighlights, profile, stats } from '../data/profile'
import { scrollToId } from '../hooks/useLenis'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import Aurora from './ui/Aurora'

const icons = { brain: Brain, server: Server, layout: LayoutTemplate }

function CountUp({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDisplay(value)
      return
    }
    let raf = 0
    const start = performance.now()
    const duration = 1200
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref} className="gradient-text-warm font-display text-[clamp(2.3rem,3.4vw,3.2rem)] font-bold leading-none tracking-[-0.04em]">
      {display}
      {suffix}
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-32">
      <Aurora className="-z-10 opacity-70" />
      <div className="wrap">
        <SectionHeading
          label="About"
          title={
            <>
              Engineering AI that works in production.
            </>
          }
          description="I sit between the model and the product — training and integrating AI, then building the APIs and interfaces that make it useful."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-[420px] lg:mx-0">
              <div className="gradient-bg absolute -inset-1.5 -z-10 rounded-[2.25rem] opacity-70 blur-[2px]" aria-hidden="true" />
              <div className="relative rounded-[2rem] border border-line bg-cream p-3 shadow-card">
                <img
                  src={profile.photoAbout}
                  alt="Devendra Pratap Singh in a white shirt"
                  width="1102"
                  height="1428"
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top"
                />
                <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-4">
                  <div>
                    <p className="font-display text-base font-semibold tracking-[-0.01em] text-ink">
                      {profile.name}
                    </p>
                    <p className="text-sm text-muted">AI/ML Engineer, Gurugram</p>
                  </div>
                  <span className="gradient-bg grid h-10 w-10 place-items-center rounded-full text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div className="animate-float absolute -right-4 -top-4 hidden rounded-2xl border border-line bg-paper px-4 py-3 shadow-card sm:block">
                <p className="text-xs text-muted">Currently at</p>
                <p className="font-display text-base font-semibold text-ink">{profile.currentCompany}</p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="font-display text-[clamp(1.35rem,2.1vw,1.75rem)] font-medium leading-[1.3] tracking-[-0.02em] text-ink">
                I'm {profile.name}, an AI/ML engineer who turns machine learning, LLM and RAG
                ideas into dependable products.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-[60ch] leading-relaxed text-muted">
                {profile.summary}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 max-w-[60ch] leading-relaxed text-muted">
                My path ran through backend development and test automation before AI — which is
                why I care as much about API contracts, CI/CD and accessibility as I do about
                model quality. At AIONOS I work with LLMs and retrieval-augmented systems; earlier
                at Magic EdTech I built Python services and automation that reached 500K+ learners.
              </p>
            </Reveal>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {aboutHighlights.map((item, i) => {
                const Icon = icons[item.icon]
                const tints = [
                  'from-accent/15 to-violet/10 text-accent',
                  'from-violet/15 to-fuchsia/10 text-violet',
                  'from-amber/20 to-cyan/10 text-amber',
                ]
                const bars = ['bg-accent', 'bg-violet', 'bg-amber']
                return (
                  <Reveal key={item.title} delay={0.1 + i * 0.08}>
                    <div className="gradient-border group relative h-full overflow-hidden rounded-2xl border border-line bg-cream p-5 transition-transform duration-300 hover:-translate-y-1">
                      <span className="absolute inset-x-0 top-0 h-1 w-full bg-gradient-to-r from-accent via-violet to-fuchsia opacity-70" aria-hidden="true" />
                      <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${tints[i % tints.length]} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <h3 className="mt-4 font-display text-base font-semibold tracking-[-0.01em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                      <span className={`absolute bottom-0 left-5 right-5 h-0.5 rounded-full ${bars[i % bars.length]} opacity-0 transition-opacity duration-300 group-hover:opacity-60`} aria-hidden="true" />
                    </div>
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={0.22}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToId('contact')}
                  className="gradient-bg inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
                >
                  Let's talk
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  Download resume
                  <Download className="h-4 w-4" />
                </a>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                  <MapPin className="h-4 w-4 text-accent" />
                  {profile.location}
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-y-8 border-t border-line pt-10 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.07}
              className={`px-0 sm:px-6 ${i > 0 ? 'lg:border-l lg:border-line' : ''} ${i === 0 ? 'lg:pl-0' : ''} ${i === 2 ? 'lg:pl-6' : ''}`}
            >
              <CountUp value={stat.value} suffix={stat.suffix} />
              <p className="mt-3 max-w-[22ch] text-sm leading-snug text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
