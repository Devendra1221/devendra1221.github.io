import { Award, Cloud, Coffee, GraduationCap } from 'lucide-react'
import { certifications, education } from '../data/profile'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import Aurora from './ui/Aurora'

const certIcons = { cloud: Cloud, coffee: Coffee }

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden border-y border-line bg-paper-soft/60 py-24 lg:py-32">
      <Aurora className="-z-10 opacity-60" />
      <div className="wrap">
        <SectionHeading
          label="Education"
          title="Foundations, certified."
          description="A computer applications background and cloud and Java certifications that back the engineering work."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="grid gap-5 lg:col-span-7">
            {education.map((item, i) => (
              <Reveal key={item.degree} delay={i * 0.08}>
                <article className="gradient-border group relative overflow-hidden rounded-[1.75rem] border border-line bg-cream p-7 shadow-card transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                  <div
                    className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 animate-drift rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.24),rgba(244,85,168,0.14)_55%,transparent_75%)] blur-2xl"
                    aria-hidden="true"
                  />
                  <div className="relative flex flex-wrap items-start justify-between gap-4">
                    <span className="gradient-bg grid h-12 w-12 place-items-center rounded-2xl text-white shadow-[0_14px_30px_-16px_rgba(46,75,255,0.8)]">
                      <GraduationCap className="h-5.5 w-5.5" />
                    </span>
                    <span className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-muted">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="relative mt-6 font-display text-[1.45rem] font-bold leading-tight tracking-[-0.03em] text-ink">
                    {item.degree}
                  </h3>
                  <p className="relative mt-2 text-[0.95rem] text-muted">{item.school}</p>
                  <div className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-soft via-[#F6D9EE] to-[#FFE9C7] px-3 py-1.5 text-xs font-medium text-accent">
                    <Award className="h-3.5 w-3.5" />
                    {item.note}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.12} className="h-full">
              <div className="flex h-full flex-col rounded-[1.75rem] border border-line bg-cream p-7 shadow-card sm:p-8">
                <p className="text-sm font-medium text-muted">Certifications</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                  Credentials that back the stack
                </h3>

                <div className="mt-7 grid gap-4">
                  {certifications.map((cert) => {
                    const Icon = certIcons[cert.icon] ?? Award
                    return (
                      <div
                        key={cert.title}
                        className="flex items-center gap-4 rounded-2xl border border-line bg-paper p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/40 hover:shadow-card"
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent/15 via-violet/15 to-fuchsia/15 text-violet">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-display text-[1rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
                            {cert.title}
                          </p>
                          <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-auto pt-8">
                  <div className="gradient-bg flex items-center gap-3 rounded-2xl px-5 py-4 text-white shadow-[0_18px_40px_-24px_rgba(46,75,255,0.8)]">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 text-white">
                      <Award className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-medium">Always learning</p>
                      <p className="text-xs text-white/75">Building with LLMs, RAG and agent systems</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
