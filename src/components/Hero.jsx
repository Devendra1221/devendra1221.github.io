import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons'
import { profile } from '../data/profile'
import { scrollToId } from '../hooks/useLenis'
import MagneticButton from './ui/MagneticButton'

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
        <div className="absolute -right-40 top-0 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(46,75,255,0.18),transparent_65%)] blur-2xl" />
        <div className="absolute -left-52 bottom-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(46,75,255,0.09),transparent_65%)] blur-2xl" />
        <div className="dotted-grid absolute left-0 top-24 h-[380px] w-full opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <span className="absolute -right-6 top-24 hidden select-none font-display text-[19vw] font-bold leading-none tracking-[-0.06em] text-stroke-ink opacity-60 xl:block">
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
              <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-cream/80 py-2 pl-3 pr-4 text-sm font-medium text-ink backdrop-blur">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Currently AI/ML Engineer at {profile.currentCompany}
              </span>
            </motion.div>

            <h1 className="mt-7 font-display text-[clamp(3.4rem,7.6vw,7rem)] font-extrabold leading-[0.88] tracking-[-0.055em] text-ink">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease, delay: 0.25 }}
                >
                  Devendra
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease, delay: 0.36 }}
                >
                  Pratap Singh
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
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[0.95rem] font-medium text-paper transition-colors hover:bg-accent"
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
              <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2.75rem] border border-line bg-accent-soft/60" aria-hidden="true" />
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

              <motion.div
                className="absolute -left-6 bottom-28 hidden sm:block"
                initial={reduce ? false : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease, delay: 0.9 }}
                aria-hidden="true"
              >
                <div className="relative grid h-28 w-28 place-items-center rounded-full bg-ink text-paper shadow-card">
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
                  <ArrowUpRight className="h-6 w-6 text-accent" />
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
