import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Check,
  Database,
  FileText,
  Network,
  Plane,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react'

function PredictionVisual() {
  const reduce = useReducedMotion()
  return (
    <div className="absolute inset-0 p-6 sm:p-7">
      <div className="flex items-start justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[0.68rem] font-medium text-white/75">
            <Plane className="h-3 w-3 text-accent" />
            XGBoost model
          </span>
          <p className="mt-4 font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-white">
            Flight cancellation
            <br />
            risk forecast
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
          <div className="flex items-end gap-1" aria-hidden="true">
            {[35, 55, 42, 72, 58, 86].map((h, i) => (
              <motion.span
                key={i}
                initial={{ height: 4 }}
                whileInView={{ height: h }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`w-2 rounded-full ${i === 5 ? 'bg-accent' : 'bg-white/25'}`}
                style={{ height: h }}
              />
            ))}
          </div>
        </div>
      </div>

      <svg viewBox="0 0 420 150" className="absolute inset-x-6 bottom-5 h-[130px] w-[calc(100%-3rem)]" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="predArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E4BFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2E4BFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 60, 90, 120].map((y) => (
          <line key={y} x1="0" x2="420" y1={y} y2={y} stroke="rgba(255,255,255,0.08)" />
        ))}
        <motion.path
          d="M0 118 C42 112 58 96 92 100 C130 105 150 68 188 76 C226 84 250 52 286 58 C322 64 344 28 380 34 C396 36 408 26 420 18"
          stroke="#8C9CFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
        <path
          d="M0 118 C42 112 58 96 92 100 C130 105 150 68 188 76 C226 84 250 52 286 58 C322 64 344 28 380 34 C396 36 408 26 420 18 L420 150 L0 150 Z"
          fill="url(#predArea)"
          opacity="0.7"
        />
        <circle cx="380" cy="34" r="4.5" fill="#fff" />
        <circle cx="380" cy="34" r="10" fill="#2E4BFF" opacity="0.35" />
      </svg>
    </div>
  )
}

function McpVisual() {
  return (
    <div className="absolute inset-0 grid place-items-center p-5">
      <svg viewBox="0 0 480 260" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <path d="M240 130 L120 70" stroke="rgba(255,255,255,0.18)" strokeDasharray="4 5" />
        <path d="M240 130 L370 62" stroke="rgba(255,255,255,0.18)" strokeDasharray="4 5" />
        <path d="M240 130 L150 205" stroke="rgba(255,255,255,0.18)" strokeDasharray="4 5" />
        <path d="M240 130 L350 200" stroke="rgba(255,255,255,0.18)" strokeDasharray="4 5" />
        <circle cx="240" cy="130" r="58" fill="rgba(46,75,255,0.16)" />
      </svg>

      <div className="relative grid w-full grid-cols-3 items-center gap-3 text-white">
        <div className="space-y-3 justify-self-start">
          <div className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-3 py-2 backdrop-blur">
            <Bot className="h-3.5 w-3.5 text-accent" />
            <span className="text-[0.72rem] font-medium">AI Agent</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-3 py-2 backdrop-blur">
            <Wrench className="h-3.5 w-3.5 text-accent" />
            <span className="text-[0.72rem] font-medium">MCP Tools</span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="grid h-28 w-28 place-items-center rounded-full border border-white/15 bg-ink/80 text-center shadow-[0_0_0_12px_rgba(255,255,255,0.04)] backdrop-blur"
          >
            <div>
              <Network className="mx-auto h-5 w-5 text-accent" />
              <p className="mt-2 font-display text-sm font-semibold leading-tight">MCP Server</p>
              <p className="mt-0.5 text-[0.64rem] text-white/50">FastMCP</p>
            </div>
          </motion.div>
          <div className="mt-3 flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-[0.68rem] text-white/70">
            <Database className="h-3 w-3 text-accent" />
            Short-term memory
          </div>
        </div>

        <div className="space-y-3 justify-self-end text-right">
          <div className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-3 py-2 backdrop-blur">
            <Plane className="h-3.5 w-3.5 text-accent" />
            <span className="text-[0.72rem] font-medium">Flight status</span>
          </div>
          <div className="flex items-center justify-end gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-3 py-2 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span className="text-[0.72rem] font-medium">Disruption alerts</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function MobileVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <span
        className="absolute -bottom-10 -left-2 select-none font-display text-[9rem] font-bold leading-none tracking-[-0.06em] text-white/[0.07]"
        aria-hidden="true"
      >
        RN
      </span>
      <motion.div
        initial={{ y: 34, opacity: 0, rotate: -3 }}
        whileInView={{ y: 0, opacity: 1, rotate: -3 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-1/2 top-7 h-[240px] w-[142px] -translate-x-1/2 rounded-[1.9rem] border border-white/20 bg-[#11162A] p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
      >
        <div className="relative h-full overflow-hidden rounded-[1.45rem] border border-white/10 bg-gradient-to-b from-[#1A2142] to-[#0D1124] p-3">
          <span className="mx-auto mb-2 block h-1 w-10 rounded-full bg-white/20" aria-hidden="true" />
          <div className="flex items-center justify-between">
            <p className="text-[0.6rem] font-semibold tracking-tight text-white">Flight verification</p>
            <ShieldCheck className="h-3 w-3 text-accent" />
          </div>
          <div className="mt-3 space-y-1.5">
            {['Ticket', 'Itinerary', 'Disruption'].map((row, i) => (
              <div
                key={row}
                className={`flex items-center justify-between rounded-lg border px-2 py-1.5 ${
                  i === 0 ? 'border-accent/50 bg-accent/15' : 'border-white/10 bg-white/[0.04]'
                }`}
              >
                <span className="text-[0.56rem] font-medium text-white/80">{row}</span>
                <Check className={`h-2.5 w-2.5 ${i === 0 ? 'text-accent' : 'text-white/40'}`} />
              </div>
            ))}
          </div>
          <div className="absolute inset-x-3 bottom-3 rounded-lg bg-accent py-1.5 text-center text-[0.55rem] font-semibold text-white">
            Verify flight
          </div>
        </div>
      </motion.div>

      <div className="absolute right-5 top-8 rounded-xl border border-white/12 bg-white/[0.07] px-3 py-2 text-white backdrop-blur">
        <div className="flex items-center gap-1.5">
          <Smartphone className="h-3.5 w-3.5 text-accent" />
          <span className="text-[0.68rem] font-medium">React Native</span>
        </div>
      </div>
      <div className="absolute bottom-6 left-5 flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.07] px-3 py-2 text-white backdrop-blur">
        <Check className="h-3.5 w-3.5 text-emerald-300" />
        <span className="text-[0.68rem] font-medium">Flight details verified</span>
      </div>
    </div>
  )
}

function RagVisual() {
  return (
    <div className="absolute inset-0 p-5 sm:p-6">
      <div className="grid h-full grid-cols-[1fr_auto_1.15fr] items-center gap-2 text-white">
        <div className="space-y-2">
          {['Document 01', 'Document 02', 'Document 03'].map((doc, i) => (
            <motion.div
              key={doc}
              initial={{ x: -16, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-2 backdrop-blur"
            >
              <FileText className="h-3.5 w-3.5 shrink-0 text-accent" />
              <div>
                <p className="text-[0.64rem] font-medium leading-tight">{doc}</p>
                <div className="mt-1 flex gap-0.5" aria-hidden="true">
                  {[10, 16, 8].map((w, j) => (
                    <span key={j} className="h-1 rounded-full bg-white/20" style={{ width: w }} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2 px-1">
          <ArrowRight className="h-4 w-4 text-white/35" />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid h-16 w-16 place-items-center rounded-2xl border border-accent/50 bg-accent/20 text-center backdrop-blur"
          >
            <div>
              <Sparkles className="mx-auto h-4 w-4 text-accent" />
              <p className="mt-1 text-[0.58rem] font-semibold">RAG</p>
            </div>
          </motion.div>
          <ArrowRight className="h-4 w-4 text-white/35" />
        </div>

        <div className="space-y-2">
          <motion.div
            initial={{ y: 14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-white/12 bg-white/[0.07] p-2.5 backdrop-blur"
          >
            <div className="flex items-center gap-1.5">
              <Bot className="h-3 w-3 text-accent" />
              <p className="text-[0.62rem] font-medium text-white/80">Agent answer</p>
            </div>
            <div className="mt-2 space-y-1.5" aria-hidden="true">
              <span className="block h-1.5 w-[92%] rounded-full bg-white/25" />
              <span className="block h-1.5 w-[78%] rounded-full bg-white/15" />
              <span className="block h-1.5 w-[60%] rounded-full bg-white/15" />
            </div>
          </motion.div>
          <div className="flex flex-wrap gap-1.5">
            {['LangChain', 'LangGraph', 'FastAPI'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-white/[0.05] px-2 py-0.5 text-[0.58rem] text-white/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectVisual({ type }) {
  switch (type) {
    case 'prediction':
      return <PredictionVisual />
    case 'mcp':
      return <McpVisual />
    case 'mobile':
      return <MobileVisual />
    case 'rag':
      return <RagVisual />
    default:
      return null
  }
}
