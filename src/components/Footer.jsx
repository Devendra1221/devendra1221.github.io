import { ArrowUp } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons'
import { profile } from '../data/profile'
import { scrollToId } from '../hooks/useLenis'

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink pb-8 pt-14 text-paper">
      <div className="gradient-bg absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="orb -left-20 bottom-0 h-[320px] w-[320px] animate-drift bg-[radial-gradient(circle,rgba(124,92,255,0.22),transparent_65%)]" />
        <span className="orb -right-20 bottom-10 h-[300px] w-[300px] animate-drift-reverse bg-[radial-gradient(circle,rgba(244,85,168,0.18),transparent_65%)]" />
      </div>
      <div className="wrap">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <button
              type="button"
              onClick={() => scrollToId('top')}
              className="font-display text-xl font-bold tracking-[-0.03em]"
            >
              Devendra<span className="gradient-text-dark">.</span>
            </button>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-paper/55">
              AI/ML Engineer building machine learning, LLM and RAG products from Gurugram, India.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToId(link.id)}
                className="w-fit text-left text-paper/60 transition-colors hover:text-paper"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-white/40"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-white/40"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-10 items-center rounded-full border border-white/15 px-4 text-sm transition-colors hover:border-white/40"
            >
              Email me
            </a>
          </div>
        </div>

        <div className="mt-14 select-none overflow-hidden" aria-hidden="true">
          <p className="gradient-text-dark whitespace-nowrap text-center font-display text-[clamp(2.2rem,9.6vw,8.4rem)] font-bold leading-[0.9] tracking-[-0.055em] opacity-60">
            Devendra Pratap Singh
          </p>
        </div>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-paper/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>Built with React, Tailwind CSS &amp; Framer Motion</p>
            <button
              type="button"
              onClick={() => scrollToId('top')}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-paper/70 transition-colors hover:border-white/40 hover:text-paper"
              aria-label="Back to top"
            >
              Top <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
