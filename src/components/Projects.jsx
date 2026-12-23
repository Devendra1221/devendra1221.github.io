import { motion } from 'framer-motion'
import { profile, projects } from '../data/profile'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from './ui/SocialIcons'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import ProjectVisual from './visuals/ProjectVisual'
import Aurora from './ui/Aurora'

export default function Projects() {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section id="projects" className="relative overflow-hidden py-24 lg:py-32">
      <Aurora className="-z-10 opacity-60" />
      <div className="wrap">
        <SectionHeading
          label="Featured Projects"
          title="Selected AI and ML work."
          description="Four builds across prediction, agent tooling, mobile and retrieval-augmented applications."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * 0.08}>
              <motion.article
                onMouseMove={handleMove}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="card-spotlight gradient-border group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-cream shadow-card"
                data-cursor="hover"
              >
                <div className={`relative h-[268px] overflow-hidden bg-gradient-to-br ${project.accent}`}>
                  <div
                    className="animate-pulse-glow absolute -left-10 -top-10 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.35),transparent_65%)] blur-2xl"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:34px_34px]"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                    <ProjectVisual type={project.visual} />
                  </div>
                  <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.68rem] font-medium text-white/85 backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div>
                    <p className="text-xs font-medium text-accent">{project.category}</p>
                    <h3 className="mt-1.5 font-display text-[1.55rem] font-bold leading-tight tracking-[-0.03em] text-ink">
                      {project.title}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-[54ch] text-[0.95rem] leading-relaxed text-muted">
                    {project.description}
                  </p>
                  {project.links && project.links.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-xs font-medium text-paper transition-colors hover:bg-accent"
                        >
                          {link.type === 'code' ? (
                            <GithubIcon className="h-3.5 w-3.5" />
                          ) : (
                            <ExternalLink className="h-3.5 w-3.5" />
                          )}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto flex flex-wrap gap-2 pt-7">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-fuchsia/40 hover:bg-fuchsia/10 hover:text-fuchsia"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-cream px-6 py-5">
            <p className="text-sm text-muted">
              More experiments, repos and code live on my GitHub profile.
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              <GithubIcon className="h-4 w-4" />
              Visit GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
