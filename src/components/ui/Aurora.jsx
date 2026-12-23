export default function Aurora({ className = '', variant = 'light' }) {
  const light = variant !== 'dark'
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <span
        className={`orb left-[-12%] top-[-18%] h-[440px] w-[440px] animate-drift ${
          light ? 'bg-[radial-gradient(circle,rgba(46,75,255,0.22),transparent_65%)]' : 'bg-[radial-gradient(circle,rgba(46,75,255,0.36),transparent_65%)]'
        }`}
      />
      <span
        className={`orb right-[-10%] top-[-10%] h-[420px] w-[420px] animate-drift-reverse ${
          light ? 'bg-[radial-gradient(circle,rgba(244,85,168,0.2),transparent_65%)]' : 'bg-[radial-gradient(circle,rgba(244,85,168,0.28),transparent_65%)]'
        }`}
      />
      <span
        className={`orb bottom-[-20%] left-[18%] h-[380px] w-[380px] animate-drift ${
          light ? 'bg-[radial-gradient(circle,rgba(255,179,71,0.22),transparent_65%)]' : 'bg-[radial-gradient(circle,rgba(255,179,71,0.22),transparent_65%)]'
        }`}
        style={{ animationDelay: '-6s' }}
      />
      <span
        className={`orb bottom-[-16%] right-[12%] h-[360px] w-[360px] animate-drift-reverse ${
          light ? 'bg-[radial-gradient(circle,rgba(39,208,245,0.2),transparent_65%)]' : 'bg-[radial-gradient(circle,rgba(39,208,245,0.28),transparent_65%)]'
        }`}
        style={{ animationDelay: '-10s' }}
      />
      <span
        className={`orb left-[38%] top-[30%] h-[300px] w-[300px] animate-float-slow ${
          light ? 'bg-[radial-gradient(circle,rgba(124,92,255,0.16),transparent_65%)]' : 'bg-[radial-gradient(circle,rgba(124,92,255,0.28),transparent_65%)]'
        }`}
      />
    </div>
  )
}
