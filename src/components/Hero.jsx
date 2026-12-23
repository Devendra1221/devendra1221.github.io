import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons'
import { profile } from '../data/profile'
import { scrollToId } from '../hooks/useLenis'
import MagneticButton from './ui/MagneticButton'
import Aurora from './ui/Aurora'

const ease = [0.16, 1, 0.3, 1]

export default function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 70])

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
  }
  const fadeUp = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
  }

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-20 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <Aurora />
        <div className="dotted-grid absolute left-0 top-24 h-[380px] w-full opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <span className="gradient-text absolute -right-6 top-24 hidden select-none font-display text-[19vw] font-bold leading-none tracking-[-0.06em] opacity-25 xl:block">
          AI/ML
        </span>
      </div>

      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <motion.div
            className="lg:col-span-7"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-cream/80 py-2 pl-3 pr-4 text-sm font-medium text-ink shadow-[0_10px_30px_-22px_rgba(124,92,255,0.7)] backdrop-blur">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Currently AI/ML Engineer at {profile.currentCompany}
              </span>
            </motion.div>

            <h1 className="mt-7 font-display text-[clamp(3.4rem,7.6vw,7rem)] font-extrabold leading-[0.88] tracking-[-0.055em] text-ink">
              <span className="block overflow-hidden pb-4 -mb-2">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease, delay: 0.25 }}
                >
                  Devendra
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-4 -mb-2">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease, delay: 0.36 }}
                >
                  <span className="gradient-text">Pratap Singh</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-[29ch] font-display text-[clamp(1.35rem,2.1vw,1.9rem)] font-medium leading-[1.2] tracking-[-0.025em] text-ink"
            >
              {profile.tagline}
            </motion.p>

            <motion.p variants={fadeUp} className="mt-5 max-w-[52ch] text-[1.02rem] leading-relaxed text-muted">
              AI/ML Engineer with 2 years of experience across machine learning, LLMs and RAG —
              building the models, APIs and interfaces that turn ideas into shipped products.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton
                as="button"
                type="button"
                onClick={() => scrollToId('projects')}
                className="gradient-bg shine group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(46,75,255,0.7)] transition-transform hover:scale-[1.03]"
              >
                Explore my work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
              <MagneticButton
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-6 py-3.5 text-[0.95rem] font-medium text-ink transition-colors hover:border-ink"
              >
                Download resume
                <Download className="h-4 w-4" />
              </MagneticButton>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-9 flex items-center gap-3">
              <span className="text-sm text-muted">Find me on</span>
              <span className="h-px w-8 bg-line" aria-hidden="true" />
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-cream text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-cream text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-5">
            <motion.div
              className="relative mx-auto w-full max-w-[430px] lg:ml-auto lg:mr-0"
              initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.35 }}
            >
              <div className="gradient-bg absolute -inset-3 -z-10 rotate-3 rounded-[2.75rem] opacity-80 blur-[1px]" aria-hidden="true" />
              <div className="absolute -inset-1 -z-10 rotate-1 rounded-[2.5rem] bg-paper" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[2.35rem] border border-line bg-paper-soft shadow-soft">
                <motion.div style={{ y: reduce ? 0 : imageY }} className="relative">
                  <img
                    src={profile.photoHero}
                    alt="Portrait of Devendra Pratap Singh"
                    width="1086"
                    height="1448"
                    className="aspect-[4/5] w-full object-cover object-center"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                </motion.div>

                <div className="absolute left-5 top-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-paper/90 px-3.5 py-1.5 text-xs font-medium text-ink backdrop-blur">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    {profile.location}
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 rounded-2xl border border-white/15 bg-ink/55 p-4 text-paper backdrop-blur-md">
                  <div>
                    <p className="font-display text-xl font-semibold leading-tight tracking-[-0.02em]">
                      {profile.role}
                    </p>
                    <p className="mt-1 text-sm text-paper/70">
                      Machine learning, LLMs &amp; RAG
                    </p>
                  </div>
                  <span className="hidden shrink-0 rounded-full border border-white/20 px-3 py-1 text-xs text-paper/80 sm:inline-flex">
                    Based in India
                  </span>
                </div>
              </div>

              <motion.span
                className="animate-float absolute -right-4 top-24 hidden items-center gap-1.5 rounded-full border border-line bg-cream/95 px-3.5 py-2 text-xs font-semibold text-ink shadow-card sm:inline-flex"
                initial={reduce ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease, delay: 1 }}
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-fuchsia" />
                LLMs &amp; RAG
              </motion.span>
              <motion.span
                className="animate-float-slow absolute -left-5 top-1/2 hidden items-center gap-1.5 rounded-full border border-line bg-cream/95 px-3.5 py-2 text-xs font-semibold text-ink shadow-card md:inline-flex"
                initial={reduce ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease, delay: 1.15 }}
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-amber" />
                FastAPI
              </motion.span>

              <motion.div
                className="absolute -left-6 bottom-28 hidden sm:block"
                initial={reduce ? false : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease, delay: 0.9 }}
                aria-hidden="true"
              >
                <div className="gradient-bg relative grid h-28 w-28 place-items-center rounded-full text-white shadow-card">
                  <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow">
                    <defs>
                      <path id="badge-circle" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
                    </defs>
                    <text className="fill-current text-[9.5px] font-semibold uppercase tracking-[2.4px]">
                      <textPath href="#badge-circle" startOffset="0">
                        AI/ML Engineer • LLM • RAG • Python •
                      </textPath>
                    </text>
                  </svg>
                  <ArrowUpRight className="h-6 w-6 text-white" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-14 hidden items-center gap-3 text-sm text-muted lg:flex"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-cream">
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </span>
          Scroll to explore
        </motion.div>
      </div>
    </section>
  )
}
