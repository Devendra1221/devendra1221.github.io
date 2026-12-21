import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Download, LoaderCircle, Mail, MapPin, Phone, Send, ShieldCheck } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons'
import { profile } from '../data/profile'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const initialForm = { name: '', email: '', message: '' }
const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (form.message.trim().length < 10) {
      next.message = 'Tell me a little more — at least 10 characters.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
          }),
        })
        if (!res.ok) throw new Error('Request failed')
      } else {
        const subject = encodeURIComponent(`Portfolio enquiry from ${form.name.trim()}`)
        const body = encodeURIComponent(
          `${form.message.trim()}\n\nFrom: ${form.name.trim()} (${form.email.trim()})`
        )
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      }
      window.setTimeout(() => {
        setStatus('success')
        setForm(initialForm)
      }, 500)
    } catch {
      setStatus('error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-24 text-paper lg:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-32 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(46,75,255,0.28),transparent_65%)] blur-2xl" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(46,75,255,0.14),transparent_65%)] blur-2xl" />
        <div
          className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
        />
      </div>

      <div className="wrap relative">
        <SectionHeading
          light
          label="Contact"
          title="Let's build something intelligent."
          description="Have a role, a project or an AI idea in mind? Send a note — or reach me directly on email, phone or LinkedIn."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col">
              <div className="grid gap-3">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent text-white">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-paper/50">Email</p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="block truncate text-[0.95rem] font-medium text-paper hover:text-accent-soft"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 py-2 text-xs font-medium text-paper/80 transition-colors hover:border-white/40 hover:text-paper"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={`tel:${profile.phoneHref}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur transition-colors hover:border-white/25"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5">
                      <Phone className="h-5 w-5 text-accent" />
                    </span>
                    <div>
                      <p className="text-xs text-paper/50">Phone</p>
                      <p className="text-[0.95rem] font-medium text-paper">{profile.phone}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5">
                      <MapPin className="h-5 w-5 text-accent" />
                    </span>
                    <div>
                      <p className="text-xs text-paper/50">Location</p>
                      <p className="text-[0.95rem] font-medium text-paper">{profile.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:border-white/40"
                >
                  <LinkedinIcon className="h-4 w-4 text-accent" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-paper/40" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:border-white/40"
                >
                  <GithubIcon className="h-4 w-4 text-accent" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-paper/40" />
                </a>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              </div>

              <p className="mt-8 max-w-[40ch] text-sm leading-relaxed text-paper/50">
                Based in Gurugram, India — currently working as AI/ML Engineer at{' '}
                {profile.currentCompany}.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-accent text-white">
                      <Check className="h-7 w-7" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.03em]">
                      Message ready to send
                    </h3>
                    <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-paper/65">
                      {endpoint
                        ? 'Thanks for reaching out — your message has been sent. I will get back to you soon.'
                        : 'Your email app should have opened with the message filled in. If it did not, write to me directly at '}
                      {!endpoint && (
                        <a
                          href={`mailto:${profile.email}`}
                          className="font-medium text-paper underline underline-offset-4"
                        >
                          {profile.email}
                        </a>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:border-white/40"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid gap-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-medium text-paper/80">
                          Your name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={update('name')}
                          placeholder="Your full name"
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                          className={`w-full rounded-xl border bg-white/[0.05] px-4 py-3 text-[0.95rem] text-paper placeholder:text-paper/30 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                            errors.name ? 'border-red-400/70' : 'border-white/12 focus:border-accent'
                          }`}
                        />
                        {errors.name && (
                          <p id="name-error" className="mt-1.5 text-xs text-red-300">
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-paper/80">
                          Email address
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={update('email')}
                          placeholder="you@example.com"
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          className={`w-full rounded-xl border bg-white/[0.05] px-4 py-3 text-[0.95rem] text-paper placeholder:text-paper/30 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                            errors.email ? 'border-red-400/70' : 'border-white/12 focus:border-accent'
                          }`}
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-1.5 text-xs text-red-300">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-2 block text-sm font-medium text-paper/80">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={form.message}
                        onChange={update('message')}
                        placeholder="Tell me about the role, project or idea…"
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className={`w-full resize-none rounded-xl border bg-white/[0.05] px-4 py-3 text-[0.95rem] text-paper placeholder:text-paper/30 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                          errors.message ? 'border-red-400/70' : 'border-white/12 focus:border-accent'
                        }`}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 text-xs text-red-300">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {status === 'error' && (
                      <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                        Something went wrong sending that. Please email me directly at{' '}
                        <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
                          {profile.email}
                        </a>
                        .
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="flex max-w-[36ch] items-center gap-2 text-xs leading-relaxed text-paper/45">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-accent" />
                        {endpoint
                          ? 'Your details are only used to reply to this message.'
                          : 'No account needed — submitting opens your email app with the message ready.'}
                      </p>
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {status === 'sending' ? (
                          <>
                            Sending
                            <LoaderCircle className="h-4 w-4 animate-spin" />
                          </>
                        ) : (
                          <>
                            Send message
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
