import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Brain,
  Cloud,
  Code2,
  Database,
  LayoutTemplate,
  Server,
  ShieldCheck,
} from 'lucide-react'
import { skillGroups } from '../data/profile'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import Aurora from './ui/Aurora'

const icons = {
  brain: Brain,
  code: Code2,
  server: Server,
  layout: LayoutTemplate,
  database: Database,
  cloud: Cloud,
  shield: ShieldCheck,
}

export default function Skills() {
  const [activeId, setActiveId] = useState(skillGroups[0].id)
  const active = skillGroups.find((group) => group.id === activeId) ?? skillGroups[0]
  const ActiveIcon = icons[active.icon]

  const onTabKeyDown = (e, index) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return
    e.preventDefault()
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1
    const next = skillGroups[(index + dir + skillGroups.length) % skillGroups.length]
    setActiveId(next.id)
    document.getElementById(`skill-tab-${next.id}`)?.focus()
  }

  return (
    <section id="skills" className="relative overflow-hidden py-24 lg:py-32">
      <Aurora className="-z-10 opacity-60" />
      <div className="wrap">
        <SectionHeading
          label="Skills"
          title="A toolbox built for AI products."
          description="Seven areas of depth, from model and agent design to the APIs, data stores and tests that hold a product together. Pick a group to explore."
        />

        <Reveal className="mt-14">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <div
              role="tablist"
              aria-label="Skill groups"
              className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {skillGroups.map((group, index) => {
                const Icon = icons[group.icon]
                const isActive = group.id === activeId
                return (
                  <button
                    key={group.id}
                    id={`skill-tab-${group.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls="skill-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveId(group.id)}
                    onKeyDown={(e) => onTabKeyDown(e, index)}
                    className={`group relative flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-[0.95rem] font-medium transition-colors lg:w-full ${
                      isActive ? 'text-paper' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skill-tab-bg"
                        className="gradient-bg absolute inset-0 rounded-2xl shadow-[0_14px_30px_-16px_rgba(46,75,255,0.8)]"
                        transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                      />
                    )}
                    <Icon className={`relative z-10 h-4.5 w-4.5 transition-transform duration-300 ${isActive ? 'text-white' : 'group-hover:scale-110'}`} />
                    <span className="relative z-10 whitespace-nowrap">{group.label}</span>
                    <span
                      className={`relative z-10 ml-auto hidden text-xs lg:inline ${
                        isActive ? 'text-paper/50' : 'text-muted/70'
                      }`}
                    >
                      {String(group.skills.length).padStart(2, '0')}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  id="skill-panel"
                  role="tabpanel"
                  aria-labelledby={`skill-tab-${active.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="card-spotlight relative min-h-[340px] overflow-hidden rounded-[2rem] border border-line bg-cream p-7 shadow-card sm:p-9"
                >
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 animate-drift rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.28),rgba(244,85,168,0.16)_55%,transparent_75%)] blur-2xl"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -bottom-20 -left-14 h-56 w-56 animate-drift-reverse rounded-full bg-[radial-gradient(circle,rgba(255,179,71,0.22),rgba(39,208,245,0.12)_55%,transparent_75%)] blur-2xl"
                    aria-hidden="true"
                  />
                  <div className="flex items-center gap-4">
                    <span className="gradient-bg grid h-12 w-12 place-items-center rounded-2xl text-white shadow-[0_14px_30px_-16px_rgba(46,75,255,0.8)]">
                      <ActiveIcon className={`h-5.5 w-5.5 ${active.icon === 'brain' ? 'rotate-6' : ''}`} />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                        {active.label}
                      </h3>
                      <p className="text-sm text-muted">
                        {active.skills.length} capabilities
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 max-w-[52ch] text-[0.98rem] leading-relaxed text-muted">
                    {active.blurb}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2.5">
                    {active.skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, y: 10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          delay: 0.04 * i,
                          duration: 0.4,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        whileHover={{ scale: 1.06, y: -2 }}
                        className="group inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-transparent hover:bg-gradient-to-r hover:from-accent hover:via-violet hover:to-fuchsia hover:text-white"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent transition-colors group-hover:bg-white" aria-hidden="true" />
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  <div className="mt-9 flex items-center gap-3 border-t border-line pt-5 text-xs text-muted">
                    <span className="inline-flex h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    Used across production work, projects and testing
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
