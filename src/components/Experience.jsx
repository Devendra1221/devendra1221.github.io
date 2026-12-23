import { useRef } from 'react'
import { motion, useSpring, useScroll, useTransform } from 'framer-motion'
import { BriefcaseBusiness, MapPin } from 'lucide-react'
import { experience } from '../data/profile'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import Aurora from './ui/Aurora'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })
  const opacity = useTransform(scrollYProgress, [0, 0.05], [0, 1])

  return (
    <section id="experience" className="relative overflow-hidden border-y border-line bg-paper-soft/60 py-24 lg:py-32">
      <Aurora className="-z-10 opacity-60" />
      <div className="wrap">
        <SectionHeading
          label="Experience"
          title="A path through code, quality and AI."
          description="Two years of shipping production software across AI engineering, backend development and test automation."
        />

        <div ref={ref} className="relative mt-16 pl-8 sm:pl-10">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-line" aria-hidden="true" />
          <motion.div
            style={{ scaleY, opacity }}
            className="gradient-bg absolute bottom-2 left-[7px] top-2 w-[3px] origin-top rounded-full"
            aria-hidden="true"
          />

          <div className="grid gap-8">
            {experience.map((job, index) => (
              <Reveal key={job.company} delay={index * 0.05}>
                <article className="relative">
                  <span
                    className={`absolute -left-8 top-7 grid h-3.5 w-3.5 place-items-center rounded-full border-2 sm:-left-10 ${
                      job.current
                        ? 'gradient-bg border-transparent shadow-[0_0_0_6px_rgba(124,92,255,0.2)]'
                        : 'border-line bg-paper'
                    }`}
                    aria-hidden="true"
                  />
                  <div
                    className={`gradient-border rounded-[1.75rem] border p-6 transition-all duration-300 sm:p-8 sm:hover:-translate-y-1 sm:hover:shadow-card ${
                      job.current
                        ? 'border-ink/15 bg-cream shadow-card'
                        : 'border-line bg-cream/70'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-[clamp(1.35rem,2.1vw,1.7rem)] font-bold tracking-[-0.025em] text-ink">
                            {job.role}
                          </h3>
                          {job.current && (
                            <span className="gradient-bg inline-flex animate-pulse-glow items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(244,85,168,0.8)]">
                              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white" aria-hidden="true" />
                              Present
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] font-medium text-ink">
                          <span className="inline-flex items-center gap-1.5">
                            <BriefcaseBusiness className="h-3.5 w-3.5 text-accent" />
                            {job.company}
                          </span>
                          <span className="inline-flex items-center gap-1 text-sm font-normal text-muted">
                            <MapPin className="h-3.5 w-3.5" />
                            {job.location}
                          </span>
                        </p>
                      </div>
                      <span className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-muted">
                        {job.period}
                      </span>
                    </div>

                    <p className="mt-4 max-w-[64ch] text-[0.98rem] leading-relaxed text-muted">
                      {job.summary}
                    </p>

                    <ul className="mt-5 grid gap-3">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/85">
                          <span className="mt-[0.62em] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-violet/50 hover:bg-violet/10 hover:text-violet"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
