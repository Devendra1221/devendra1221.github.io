import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons'
import { profile } from '../data/profile'
import { scrollToId } from '../hooks/useLenis'
import { useActiveSection } from '../hooks/useActiveSection'

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const sectionIds = links.map((link) => link.id)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const lenis = window.__lenis
    if (open) {
      document.body.style.overflow = 'hidden'
      lenis?.stop()
    } else {
      document.body.style.overflow = ''
      lenis?.start()
    }
    return () => {
      document.body.style.overflow = ''
      lenis?.start()
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    window.setTimeout(() => scrollToId(id), open ? 260 : 0)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[90] pt-3 sm:pt-5">
        <div className="wrap">
          <div
            className={`flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
              scrolled
                ? 'border-line/80 bg-paper/80 shadow-[0_18px_50px_-30px_rgba(10,14,24,0.45)] backdrop-blur-xl'
                : 'border-transparent bg-transparent'
            }`}
          >
            <button
              type="button"
              onClick={() => go('top')}
              className="group font-display text-lg font-bold tracking-[-0.03em] text-ink"
              aria-label="Devendra Pratap Singh, back to top"
            >
              Devendra<span className="gradient-text-warm transition-transform duration-300 group-hover:scale-125">.</span>
            </button>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {links.map((link) => {
                const isActive = active === link.id
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => go(link.id)}
                    className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-soft via-[#FBD5EC] to-[#FFE7C2]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={profile.resume}
                download
                className="gradient-bg hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white shadow-[0_12px_30px_-16px_rgba(46,75,255,0.8)] sm:inline-flex"
              >
                Resume
                <Download className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-cream text-ink lg:hidden"
                aria-label="Open menu"
                aria-expanded={open}
              >
                <Menu className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex flex-col bg-ink text-paper lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="wrap flex items-center justify-between py-6">
              <span className="font-display text-lg font-bold tracking-[-0.03em]">
                Devendra<span className="gradient-text-warm">.</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-paper"
                aria-label="Close menu"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <nav className="wrap flex flex-1 flex-col justify-center gap-1" aria-label="Mobile">
              {links.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => go(link.id)}
                  className="group flex items-center justify-between border-b border-white/10 py-4 text-left"
                >
                  <span className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                    {link.label}
                  </span>
                  <ArrowUpRight className="h-6 w-6 text-paper/40 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                </motion.button>
              ))}
            </nav>
            <div className="wrap flex items-center justify-between gap-4 py-7">
              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-paper"
                  aria-label="GitHub"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-paper"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              </div>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-sm font-medium text-ink"
              >
                Download resume <Download className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
