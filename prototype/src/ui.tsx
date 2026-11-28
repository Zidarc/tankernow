import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Check, ChevronLeft, ChevronsRight, Truck } from 'lucide-react'
import { STEPS } from './data'

export function IconBtn({ label, onClick, children, active }: { label: string; onClick?: () => void; children: ReactNode; active?: boolean }) {
  return (
    <button aria-label={label} onClick={onClick}
      className={`press grid size-12 shrink-0 place-items-center rounded-full shadow-card transition ${active ? 'bg-primary text-on-primary' : 'bg-surface/80 text-text hover:bg-surface'}`}>
      {children}
    </button>
  )
}

export function Header({ title, onBack, right }: { title?: string; onBack?: () => void; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 pt-2">
      {onBack ? <IconBtn label="Back" onClick={onBack}><ChevronLeft size={22} /></IconBtn> : <span className="size-12" />}
      {title && <h1 className="text-lg font-semibold">{title}</h1>}
      {right ?? <span className="size-12" />}
    </div>
  )
}

export function Pills<T extends string>({ options, value, onChange, label }: { options: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-2">
      {options.map((o) => (
        <button key={o} role="radio" aria-checked={value === o} onClick={() => onChange(o)}
          className={`press min-h-11 flex-1 rounded-pill px-4 text-sm font-medium transition ${value === o ? 'bg-primary text-on-primary shadow-float' : 'bg-surface text-muted hover:text-text'}`}>
          {o}
        </button>
      ))}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-card bg-surface p-4 shadow-card ${className}`}>{children}</div>
}

export function PrimaryBtn({ children, onClick, disabled }: { children: ReactNode; onClick?: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className="press flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-primary px-5 font-semibold text-on-primary shadow-float transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:bg-[#B9C4D6] disabled:shadow-none">
      {children}
    </button>
  )
}

export function GhostBtn({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="press flex min-h-11 items-center justify-center gap-2 rounded-pill bg-surface-2 px-4 text-sm font-semibold text-primary hover:bg-primary-soft">
      {children}
    </button>
  )
}

/** Slide-to-confirm bar (reference style). Drag the knob, or press it with keyboard/tap-and-hold fallback via the button. */
export function SlideToConfirm({ label, onConfirm, icon }: { label: string; onConfirm: () => void; icon: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const [x, setX] = useState(0)
  const start = useRef<number | null>(null)
  const max = () => (track.current ? track.current.offsetWidth - 64 : 200)
  return (
    <div ref={track} className="relative flex h-16 items-center rounded-pill bg-surface p-1 shadow-card select-none">
      <button aria-label={label} onKeyDown={(e) => e.key === 'Enter' && onConfirm()} onClick={(e) => { if (e.detail === 0) onConfirm() }}
        onPointerDown={(e) => { start.current = e.clientX - x; (e.target as HTMLElement).setPointerCapture(e.pointerId) }}
        onPointerMove={(e) => { if (start.current !== null) setX(Math.max(0, Math.min(max(), e.clientX - start.current))) }}
        onPointerUp={() => { start.current = null; if (x > max() * 0.7) { setX(max()); onConfirm() } else if (x < 4) onConfirm(); else setX(0) }}
        style={{ transform: `translateX(${x}px)` }}
        className="z-10 grid size-14 touch-none place-items-center rounded-full bg-primary text-on-primary shadow-float transition-transform">
        {icon}
      </button>
      <span className="shine-text pointer-events-none absolute inset-0 grid place-items-center pl-10 text-sm font-semibold">{label}</span>
      <ChevronsRight aria-hidden className="nudge pointer-events-none absolute right-5 text-primary" size={20} />
    </div>
  )
}

export function StatusSteps({ step, tone = 'primary' }: { step: number; tone?: 'primary' | 'warning' | 'danger' }) {
  const cur = tone === 'warning' ? 'bg-warning' : tone === 'danger' ? 'bg-danger' : 'bg-primary'
  return (
    <ol className="grid grid-cols-4 gap-1" aria-label="Delivery status">
      {STEPS.map((s, i) => {
        const done = i < step || (i === 3 && step === 3)
        const current = i === step && step !== 3
        return (
          <li key={s} className="flex flex-col gap-1.5">
            <span className={`h-2 overflow-hidden rounded-pill ${done ? 'bg-success' : current ? cur : 'bg-border'}`}>{current && <span className="stripes block h-full w-full" />}</span>
            <span className={`flex items-center gap-1 text-[11px] leading-tight ${done || current ? 'font-semibold text-text' : 'text-muted'}`}>
              {done && <Check size={11} className="shrink-0 text-success" aria-hidden />}{s}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton rounded-card ${className}`} aria-hidden />
}

export function Toast({ text }: { text: string }) {
  return <div role="status" className="animate-fade-up absolute bottom-28 left-1/2 z-50 -translate-x-1/2 rounded-pill bg-text px-5 py-3 text-sm font-medium text-white shadow-float">{text}</div>
}

/** Animated water waves, place inside a relative/overflow-hidden container. */
export function Wave({ className = '', opacity = 0.18 }: { className?: string; opacity?: number }) {
  const path = 'M0 20 Q 25 0 50 20 T 100 20 T 150 20 T 200 20 V 40 H 0 Z'
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-hidden ${className}`}>
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="wave absolute bottom-0 h-full w-[200%]" style={{ opacity }}><path d={path} fill="#fff" /></svg>
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="wave-slow absolute -bottom-2 h-full w-[200%]" style={{ opacity: opacity * 1.4 }}><path d={path} fill="#fff" /></svg>
    </div>
  )
}

/** Counts a number up from 0 on mount. */
export function CountUp({ to, format = (n: number) => n.toLocaleString('en-PK'), ms = 1100 }: { to: number; format?: (n: number) => string; ms?: number }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return }
    let raf = 0; const t0 = performance.now()
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / ms); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [to, ms])
  return <span className="num">{format(n)}</span>
}

/** Vertical tank with animated water fill (level 0-100). */
export function TankLevel({ level, tone = 'primary' }: { level: number; tone?: 'primary' | 'warning' | 'success' }) {
  const fill = tone === 'warning' ? 'bg-[#E8A93A]' : tone === 'success' ? 'bg-[#34B97A]' : 'bg-primary-light'
  return (
    <div className="relative h-14 w-10 shrink-0 overflow-hidden rounded-[12px] border-2 border-border bg-surface-2" role="img" aria-label={`Tank ${level}% full`}>
      <div className={`fill-up absolute inset-x-0 bottom-0 ${fill}`} style={{ height: `${level}%` }}>
        <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="wave absolute -top-2 h-3 w-[200%]"><path d="M0 20 Q 25 0 50 20 T 100 20 T 150 20 T 200 20 V 40 H 0 Z" className={tone === 'warning' ? 'fill-[#E8A93A]' : tone === 'success' ? 'fill-[#34B97A]' : 'fill-[#6B9BEA]'} /></svg>
      </div>
      <span className="num absolute inset-0 grid place-items-center text-[11px] font-bold text-text">{level}%</span>
    </div>
  )
}

/** Live route card: truck drives along the route to the building (reference screen 3). */
export function LiveRoute({ eta, label }: { eta: string; label: string }) {
  const d = 'M 30 120 C 90 120, 90 40, 160 50 S 250 110, 320 40'
  return (
    <div className="relative h-52 overflow-hidden rounded-card bg-[#E6ECF4] shadow-card" aria-label={`${label}, ${eta}`}>
      <MapTiles />
      <svg viewBox="0 0 360 170" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        <path d={d} stroke="#2864D2" strokeWidth="5" strokeLinecap="round" fill="none" strokeDasharray="10 8" />
      </svg>
      <div className="absolute inset-0" style={{ transform: 'scale(1)', width: '100%', height: '100%' }}>
        <div className="truck-drive absolute left-0 top-0 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-float"
          style={{ offsetPath: `path('${d}')` } as CSSProperties}><Truck size={18} /></div>
      </div>
      <span className="absolute right-[8%] top-[18%] grid size-9 place-items-center rounded-full bg-surface shadow-card"><span className="pulse-pink size-3 rounded-full bg-accent" /></span>
      <span className="absolute left-3 top-3 rounded-pill bg-surface/90 px-3 py-1.5 text-xs font-semibold shadow-card">{label}</span>
      <span className="absolute bottom-3 left-3 rounded-pill bg-primary px-3 py-1.5 text-sm font-bold text-white shadow-float">{eta}</span>
    </div>
  )
}

export const stagger = (i: number): CSSProperties => ({ animationDelay: `${i * 70}ms` })

/** Real map background: OpenStreetMap tiles, centred on Gulistan-e-Jauhar, Karachi (zoom 15). Needs internet. */
export function MapTiles() {
  const z = 15, cx = 22494, cy = 14041
  const tiles: { x: number; y: number; dx: number; dy: number }[] = []
  for (let dy = -1; dy <= 1; dy++) for (let dx = -2; dx <= 2; dx++) tiles.push({ x: cx + dx, y: cy + dy, dx, dy })
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-1/2" style={{ width: 1280, height: 768, marginLeft: -640 + 20, marginTop: -384 - 30 }}>
        {tiles.map((t) => (
          <img key={`${t.x}-${t.y}`} src={`https://tile.openstreetmap.org/${z}/${t.x}/${t.y}.png`} alt="" width={256} height={256} loading="lazy"
            className="absolute select-none" style={{ left: (t.dx + 2) * 256, top: (t.dy + 1) * 256, filter: 'grayscale(.85) brightness(1.06) contrast(.92)' }} />
        ))}
      </div>
      <div className="absolute inset-0 bg-[rgb(228_237_251/.25)]" />
      <span className="absolute bottom-1 right-2 rounded bg-white/80 px-1 text-[9px] text-muted">© OpenStreetMap contributors</span>
    </div>
  )
}
