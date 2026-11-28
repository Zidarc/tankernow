import { useEffect, useState } from 'react'
import {
  Bell, Building2, CalendarClock, Camera, ChartColumn, CircleCheck, CircleX, Clock, Download, Droplets, House,
  LifeBuoy, MapPin, MessageCircle, Minus, Phone, Plus, Receipt, Send, Share2, Siren, Star, TriangleAlert, Truck, WifiOff, X, Zap,
} from 'lucide-react'
import { buildingTheme, buildings, complaints, manager, report, rs, suppliers, tankersToday, type BuildingId, type Tanker } from './data'
import { Card, CountUp, GhostBtn, Header, IconBtn, LiveRoute, MapTiles, Pills, PrimaryBtn, Skeleton, SlideToConfirm, StatusSteps, TankLevel, Toast, Wave, stagger } from './ui'

type Screen = 'intro' | 'signin' | 'phone' | 'otp' | 'setup' | 'home' | 'book' | 'suppliers' | 'confirmed' | 'dashboard' | 'report' | 'help' | 'problem'
type Order = Record<BuildingId, { on: boolean; count: number; size: 'Full' | 'Half' }>

export default function App() {
  const [screen, setScreen] = useState<Screen>('intro')
  const [filter, setFilter] = useState<BuildingId | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [order, setOrder] = useState<Order>({ A: { on: true, count: 1, size: 'Full' }, B: { on: false, count: 1, size: 'Full' }, C: { on: true, count: 1, size: 'Full' } })
  const [auto, setAuto] = useState<'One-time' | 'Auto-book daily'>('Auto-book daily')
  const [when, setWhen] = useState<'Now' | 'Schedule'>('Now')
  const [supplierId, setSupplierId] = useState<string | null>(null)
  const [problemFor, setProblemFor] = useState<Tanker | null>(null)

  const say = (t: string) => { setToast(t); setTimeout(() => setToast(null), 2200) }
  const go = (s: Screen) => { if (s === 'dashboard' && screen !== 'home') setFilter(null); setScreen(s); window.scrollTo(0, 0) }
  const tabs = !['intro', 'signin', 'phone', 'otp', 'setup', 'book', 'suppliers', 'confirmed', 'problem'].includes(screen)

  return (
    <div className="flex min-h-full items-center justify-center sm:py-8">
      <div className="bg-haze relative flex min-h-dvh w-full max-w-[390px] flex-col bg-bg sm:min-h-[820px] sm:overflow-hidden sm:rounded-[44px] sm:shadow-2xl">
        <main className="flex flex-1 flex-col gap-5 px-4 pb-32 pt-4">
          {screen === 'intro' && <Intro onDone={() => go('signin')} />}
          {screen === 'signin' && <SignIn onDone={() => go('setup')} onPhone={() => go('phone')} />}
          {screen === 'phone' && <PhoneEntry go={go} />}
          {screen === 'otp' && <Otp go={go} />}
          {screen === 'setup' && <SetupBuildings onDone={() => go('home')} />}
          {screen === 'home' && <Home go={go} openBuilding={(b) => { setFilter(b); go('dashboard') }} />}
          {screen === 'book' && <Book order={order} setOrder={setOrder} auto={auto} setAuto={setAuto} when={when} setWhen={setWhen} go={go} />}
          {screen === 'suppliers' && <Suppliers order={order} selected={supplierId} setSelected={setSupplierId} go={go} />}
          {screen === 'confirmed' && <Confirmed order={order} auto={auto} supplierId={supplierId} go={go} say={say} />}
          {screen === 'dashboard' && <Dashboard filter={filter} clearFilter={() => setFilter(null)} go={go} say={say} report={(t) => { setProblemFor(t); go('problem') }} />}
          {screen === 'report' && <MonthlyReport say={say} />}
          {screen === 'help' && <Help go={go} say={say} />}
          {screen === 'problem' && <Problem tanker={problemFor} go={go} />}
        </main>
        {tabs && <TabBar screen={screen} go={go} />}
        {toast && <Toast text={toast} />}
      </div>
    </div>
  )
}

function TabBar({ screen, go }: { screen: Screen; go: (s: Screen) => void }) {
  const items: { s: Screen; label: string; icon: typeof House }[] = [
    { s: 'home', label: 'Home', icon: House }, { s: 'dashboard', label: 'Dashboard', icon: Truck },
    { s: 'report', label: 'Reports', icon: ChartColumn }, { s: 'help', label: 'Help', icon: LifeBuoy },
  ]
  return (
    <nav aria-label="Main" className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-2 rounded-pill bg-surface/90 p-2 shadow-card backdrop-blur sm:absolute">
      {items.map(({ s, label, icon: I }) => {
        const active = screen === s || (s === 'home' && ['book', 'suppliers', 'confirmed'].includes(screen)) || (s === 'help' && screen === 'problem')
        return (
          <button key={s} onClick={() => go(s)} aria-label={label} aria-current={active ? 'page' : undefined}
            className={`grid size-14 place-items-center rounded-full transition ${active ? 'bg-primary text-on-primary shadow-float' : 'text-muted hover:bg-surface-2'}`}>
            <I size={22} />
          </button>
        )
      })}
    </nav>
  )
}

/* ---------- 1. Sign in (fake Google) ---------- */
function SignIn({ onDone, onPhone }: { onDone: () => void; onPhone: () => void }) {
  const [picker, setPicker] = useState(false)
  return (
    <div className="flex flex-1 flex-col gap-6 pt-10">
      <div className="bg-hero relative overflow-hidden rounded-card p-6 pb-14 text-white shadow-float animate-fade-up">
        <div className="relative grid size-16 place-items-center">
          <span className="ripple absolute inset-0 rounded-full border-2 border-white/60" aria-hidden />
          <span className="ripple absolute inset-0 rounded-full border-2 border-white/60" style={{ animationDelay: '1.2s' }} aria-hidden />
          <Droplets size={40} className="floaty" aria-hidden />
        </div>
        <p className="mt-6 text-sm font-medium text-white/85">TankerNow</p>
        <h1 className="text-[34px] font-bold leading-tight tracking-tight">Water for all your buildings, on time.</h1>
        <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/15" aria-hidden />
        <Wave />
      </div>
      <p className="text-muted">Book tankers for every building, track them live and keep residents updated. No phone calls.</p>
      <div className="mt-auto flex flex-col gap-3 pb-6">
        <button onClick={() => setPicker(true)} className="press flex min-h-14 items-center justify-center gap-3 rounded-pill bg-surface font-semibold shadow-card hover:bg-surface-2">
          <span className="grid size-6 place-items-center rounded-full bg-[conic-gradient(#EA4335_0_25%,#FBBC05_0_50%,#34A853_0_75%,#4285F4_0)] text-[11px] font-bold text-white">G</span>
          Continue with Google
        </button>
        <button onClick={onPhone} className="min-h-11 text-sm font-semibold text-primary">Use phone number instead</button>
      </div>
      {picker && (
        <div role="dialog" aria-label="Choose an account" className="absolute inset-0 z-50 grid place-items-end bg-text/40 p-4">
          <div className="animate-fade-up w-full rounded-card bg-surface p-5">
            <p className="text-sm text-muted">Choose an account to continue to TankerNow</p>
            <button onClick={onDone} className="mt-4 flex w-full items-center gap-3 rounded-control p-3 text-left hover:bg-surface-2">
              <span className="grid size-11 place-items-center rounded-full bg-primary font-semibold text-white">IQ</span>
              <span><span className="block font-semibold">{manager.name}</span><span className="text-sm text-muted">{manager.email}</span></span>
            </button>
            <button onClick={() => setPicker(false)} className="mt-2 min-h-11 w-full text-sm font-semibold text-muted">Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------- 2. Home ---------- */
function Home({ go, openBuilding }: { go: (s: Screen) => void; openBuilding: (b: BuildingId) => void }) {
  const chip = { late: 'bg-warning-soft text-warning', delivered: 'bg-success-soft text-success', onway: 'bg-primary-soft text-primary', none: 'bg-surface-2 text-muted' }
  const Icon = { late: TriangleAlert, delivered: CircleCheck, onway: Truck, none: Clock }
  return (
    <>
      <div className="flex items-center justify-between pt-2">
        <span className="grid size-14 place-items-center rounded-full bg-primary text-lg font-bold text-white shadow-float">IQ</span>
        <div className="flex gap-2">
          <IconBtn label="Area"><MapPin size={20} /></IconBtn>
          <span className="relative"><IconBtn label="Notifications, 2 new" onClick={() => go('dashboard')}><Bell size={20} /></IconBtn><span className="pulse-pink absolute right-0.5 top-0.5 grid size-5 place-items-center rounded-full bg-accent text-[10px] font-bold text-white" aria-hidden>2</span></span>
        </div>
      </div>
      <div>
        <p className="text-muted">Good morning, {manager.firstName}</p>
        <h1 className="text-[34px] font-bold leading-tight tracking-tight">Water for <span className="text-accent-strong">3 buildings</span> today</h1>
      </div>
      <button onClick={() => go('dashboard')} className="press bg-hero relative overflow-hidden rounded-card p-5 pb-12 text-left text-white shadow-float animate-fade-up">
        <div className="inline-flex items-center gap-2 rounded-pill bg-accent px-3 py-1.5 text-sm font-bold text-white shadow-[0_6px_18px_rgb(232_70_124/.45)]"><Zap size={15} aria-hidden /> Auto-book on · 7:00 am</div>
        <p className="num mt-3 text-6xl font-bold tracking-tight"><CountUp to={4} ms={900} /><span className="text-2xl font-semibold text-white/80"> / 6</span></p>
        <p className="text-sm text-white/85">tankers on track today</p>
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-pill bg-white/20 px-3 py-1.5 text-sm font-semibold"><TriangleAlert size={14} aria-hidden /> 1 late · 1 cancelled</p>
        <div className="absolute -bottom-12 -right-8 size-40 rounded-full bg-white/15" aria-hidden />
        <Truck size={64} className="floaty absolute right-6 top-8 text-white/30" aria-hidden />
        <Wave />
      </button>
      <div className="grid grid-cols-4 gap-2">
        {([
          { label: 'Book', icon: Truck, cls: 'bg-hero', to: 'book' },
          { label: 'Track', icon: MapPin, cls: 'bg-hero-mint', to: 'dashboard' },
          { label: 'Report', icon: ChartColumn, cls: 'bg-hero-pink', to: 'report' },
          { label: 'Help', icon: LifeBuoy, cls: 'bg-hero-amber', to: 'help' },
        ] as const).map(({ label, icon: I, cls, to }, i) => (
          <button key={label} onClick={() => go(to)} className="press animate-fade-up flex flex-col items-center gap-1.5" style={stagger(i)}>
            <span className={`${cls} grid size-16 place-items-center rounded-[22px] text-white shadow-card`}><I size={24} aria-hidden /></span>
            <span className="text-xs font-semibold">{label}</span>
          </button>
        ))}
      </div>
      <section className="flex flex-col gap-3">
        <button onClick={() => go('dashboard')} role="alert" className="press flex items-start gap-3 rounded-card bg-warning-soft p-4 text-left">
          <span className="pulse-warn grid size-10 shrink-0 place-items-center rounded-full bg-white text-warning"><Droplets size={18} aria-hidden /></span>
          <span className="text-sm"><span className="block font-semibold text-warning">Block A tank is low: 22%</span><span className="text-text/80">Its tanker is 35 min late (new ETA 2:50 pm). About 3 hours of water left.</span></span>
        </button>
        <h2 className="flex items-center gap-2 text-lg font-semibold"><span className="size-2.5 rounded-full bg-accent" aria-hidden />My buildings</h2>
        {buildings.map((b, i) => {
          const I = Icon[b.today.kind]
          return (
            <div key={b.id} className="animate-fade-up" style={stagger(i + 1)}>
            <button onClick={() => openBuilding(b.id)} aria-label={`${b.name}: ${b.today.text}. Open tankers`} className={`press lift flex w-full items-center gap-3 rounded-card border-l-[6px] bg-surface p-4 text-left shadow-card ${buildingTheme[b.id].bar}`}>
              <TankLevel level={b.level} tone={b.level < 30 ? 'warning' : b.level > 80 ? 'success' : 'primary'} />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 whitespace-nowrap font-semibold"><span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${buildingTheme[b.id].solid}`}>{b.id}</span>{b.name}</p>
                <p className="truncate text-sm text-muted">{b.flats} flats · {b.address}</p>
              </div>
              <span className={`inline-flex shrink-0 items-center gap-1 rounded-pill px-2.5 py-1 text-xs font-semibold ${chip[b.today.kind]}`}><I size={12} aria-hidden />{b.today.text}</span>
            </button>
            </div>
          )
        })}
      </section>
      <PrimaryBtn onClick={() => go('book')}><Truck size={20} aria-hidden /> Book tankers</PrimaryBtn>
    </>
  )
}

/* ---------- 3. Book tankers ---------- */
function Book({ order, setOrder, auto, setAuto, when, setWhen, go }: {
  order: Order; setOrder: (o: Order) => void; auto: 'One-time' | 'Auto-book daily'; setAuto: (a: 'One-time' | 'Auto-book daily') => void
  when: 'Now' | 'Schedule'; setWhen: (w: 'Now' | 'Schedule') => void; go: (s: Screen) => void
}) {
  const [limit, setLimit] = useState<'Rs 3,000' | 'Rs 3,500' | 'Rs 4,000'>('Rs 4,000')
  const tooLow = auto === 'Auto-book daily' && limit === 'Rs 3,000'
  const upd = (id: BuildingId, p: Partial<Order[BuildingId]>) => setOrder({ ...order, [id]: { ...order[id], ...p } })
  const picked = buildings.filter((b) => order[b.id].on)
  const count = picked.reduce((n, b) => n + order[b.id].count, 0)
  const total = picked.reduce((n, b) => n + order[b.id].count * (order[b.id].size === 'Full' ? 3500 : 2000), 0)
  return (
    <>
      <Header title="Book tankers" onBack={() => go('home')} />
      <Pills label="Booking type" options={['One-time', 'Auto-book daily'] as const} value={auto} onChange={setAuto} />
      {auto === 'Auto-book daily' && (
        <div className="bg-hero rounded-card p-4 text-white shadow-float">
          <p className="flex items-center gap-2 font-semibold"><span className="grid size-8 place-items-center rounded-full bg-accent shadow-[0_6px_18px_rgb(232_70_124/.45)]"><Zap size={16} aria-hidden /></span> Every day at 7:00 am</p>
          <p className="mt-1 text-sm text-white/90">Booked, confirmed and shared to each building's WhatsApp group automatically. Never pays more than your limit.</p>
          <p className="mt-3 flex items-center justify-between rounded-pill bg-white/15 py-1.5 pl-3 pr-1.5 text-sm font-semibold">
            <span className="flex items-center gap-2"><MessageCircle size={15} aria-hidden /> Auto-share updates to WhatsApp groups</span>
            <span className="rounded-pill bg-white px-2.5 py-1 text-xs font-bold text-primary">On</span>
          </p>
          <p className="mt-3 text-xs font-semibold text-white/90">Max price per tanker</p>
          <div className="mt-2 flex gap-2" role="radiogroup" aria-label="Max price per tanker">
            {(['Rs 3,000', 'Rs 3,500', 'Rs 4,000'] as const).map((l) => (
              <button key={l} role="radio" aria-checked={limit === l} onClick={() => setLimit(l)}
                className={`press min-h-10 flex-1 rounded-pill text-sm font-bold ${limit === l ? 'bg-white text-primary' : 'bg-white/20 text-white'}`}>{l}</button>
            ))}
          </div>
        </div>
      )}
      {tooLow && (
        <div role="alert" className="flex items-start gap-2 rounded-control bg-danger-soft p-3 text-sm font-medium text-danger">
          <TriangleAlert size={16} className="mt-0.5 shrink-0" aria-hidden /> No supplier under Rs 3,000 today. Raise the limit to continue.
        </div>
      )}
      {auto === 'One-time' && <Pills label="When" options={['Now', 'Schedule'] as const} value={when} onChange={setWhen} />}
      <section className="flex flex-col gap-3">
        {buildings.map((b) => {
          const o = order[b.id]
          return (
            <Card key={b.id} className={o.on ? 'ring-2 ring-primary' : ''}>
              <label className="flex min-h-11 cursor-pointer items-center gap-3">
                <input type="checkbox" checked={o.on} onChange={(e) => upd(b.id, { on: e.target.checked })} className="size-5 accent-primary" />
                <span className="flex-1"><span className="block font-semibold">{b.name}</span><span className="text-sm text-muted">Tank {b.tankGallons.toLocaleString()} gal</span></span>
              </label>
              {o.on && (
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center gap-1 rounded-pill bg-surface-2 p-1" aria-label={`${b.name} number of tankers`}>
                    <button aria-label="Fewer tankers" onClick={() => upd(b.id, { count: Math.max(1, o.count - 1) })} className="grid size-11 place-items-center rounded-full bg-surface"><Minus size={18} /></button>
                    <span className="num w-8 text-center text-lg font-bold" aria-live="polite">{o.count}</span>
                    <button aria-label="More tankers" onClick={() => upd(b.id, { count: Math.min(5, o.count + 1) })} className="grid size-11 place-items-center rounded-full bg-surface"><Plus size={18} /></button>
                  </div>
                  <div className="flex-1"><Pills label={`${b.name} size`} options={['Half', 'Full'] as const} value={o.size} onChange={(v) => upd(b.id, { size: v })} /></div>
                </div>
              )}
            </Card>
          )
        })}
      </section>
      <div className="flex items-end justify-between">
        <span className="text-muted">{count} tanker{count === 1 ? '' : 's'}</span>
        <span className="num text-2xl font-bold">{rs(total)}</span>
      </div>
      {count === 0 && <p className="text-sm text-danger">Pick at least one building</p>}
      <PrimaryBtn disabled={count === 0 || tooLow} onClick={() => go('suppliers')}>Choose supplier</PrimaryBtn>
    </>
  )
}

/* ---------- 4. Choose supplier ---------- */
function Suppliers({ order, selected, setSelected, go }: { order: Order; selected: string | null; setSelected: (s: string) => void; go: (s: Screen) => void }) {
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t) }, [])
  const names = buildings.filter((b) => order[b.id].on).map((b) => b.name).join(' & ')
  return (
    <>
      <Header title="Choose supplier" onBack={() => go('book')} />
      <div className="relative h-44 overflow-hidden rounded-card bg-[#E3E9F2] shadow-card" aria-label="Map of nearby tankers">
        <MapTiles />
        <span className="absolute left-[45%] top-[40%] grid size-9 place-items-center rounded-full bg-primary text-white shadow-float"><Building2 size={16} /></span>
        {[[18, 25], [70, 55], [82, 20], [30, 70]].map(([l, t], i) => (
          <span key={i} style={{ left: `${l}%`, top: `${t}%` }} className="absolute grid size-7 place-items-center rounded-full bg-surface text-primary shadow-card"><Truck size={14} /></span>
        ))}
        <span className="absolute bottom-2 left-2 rounded-pill bg-surface/90 px-3 py-1 text-xs font-semibold">Tankers near {names}</span>
      </div>
      <section className="flex flex-col gap-3" aria-busy={loading}>
        {loading ? [0, 1, 2].map((i) => <Skeleton key={i} className="h-24" />) : [...suppliers].sort((a, b) => a.etaMin - b.etaMin).map((s, i) => (
          <button key={s.id} onClick={() => setSelected(s.id)} aria-pressed={selected === s.id} style={stagger(i)}
            className={`press animate-fade-up rounded-card bg-surface p-4 text-left shadow-card transition ${selected === s.id ? 'ring-2 ring-primary' : 'hover:bg-surface-2'}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold text-white ${['bg-hero', 'bg-hero-mint', 'bg-hero-pink', 'bg-hero-amber'][i % 4]}`} aria-hidden>{s.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                <div>
                <p className="font-semibold">{s.name}</p>
                {s.id === 's4' && <span className="mt-1 inline-flex items-center gap-1 rounded-pill bg-accent px-2 py-0.5 text-[11px] font-bold text-white"><Zap size={10} aria-hidden /> Fastest</span>}
                {s.id === 's3' && <span className="mt-1 inline-flex rounded-pill bg-accent-soft px-2 py-0.5 text-[11px] font-bold text-accent-strong">Cheapest</span>}
                <p className="mt-0.5 flex items-center gap-1 text-sm text-muted"><Star size={13} className="fill-amber text-amber" aria-hidden /> {s.rating} · {s.trips.toLocaleString()} trips</p>
                </div>
              </div>
              <div className="text-right">
                <p className="num text-lg font-bold">{rs(s.priceFull)}</p>
                <p className="text-xs text-muted">Full 6,000 gal</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 rounded-pill bg-primary-soft px-2.5 py-1 text-primary"><Clock size={12} aria-hidden /> ETA {s.etaMin} min</span>
              {s.hydrantFilled && <span className="inline-flex items-center gap-1 rounded-pill bg-success-soft px-2.5 py-1 text-success"><Droplets size={12} aria-hidden /> Filled at hydrant</span>}
            </div>
          </button>
        ))}
      </section>
      {selected ? <SlideToConfirm label="Slide to confirm order" icon={<Truck size={22} />} onConfirm={() => go('confirmed')} /> : <PrimaryBtn disabled>Pick a supplier</PrimaryBtn>}
    </>
  )
}

/* ---------- 5. Booking confirmed ---------- */
function Confirmed({ order, auto, supplierId, go, say }: { order: Order; auto: string; supplierId: string | null; go: (s: Screen) => void; say: (t: string) => void }) {
  const s = suppliers.find((x) => x.id === supplierId) ?? suppliers[0]
  const [preview, setPreview] = useState<string | null>(null)
  const [busy, setBusy] = useState(true)
  useEffect(() => { const t = setTimeout(() => setBusy(false), 1300); return () => clearTimeout(t) }, [])
  if (busy) return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center" role="status">
      <div className="relative grid size-24 place-items-center">
        <span className="ripple absolute inset-0 rounded-full border-2 border-primary" aria-hidden />
        <span className="ripple absolute inset-0 rounded-full border-2 border-primary" style={{ animationDelay: '1.2s' }} aria-hidden />
        <span className="grid size-16 place-items-center rounded-full bg-primary text-white shadow-float"><Truck size={28} className="floaty" aria-hidden /></span>
      </div>
      <p className="text-xl font-bold">Confirming with supplier…</p>
      <p className="text-muted">{s.name}</p>
    </div>
  )
  // DEMO: choosing Safoora (s3) shows the 'supplier didn't confirm' failure state
  if (s.id === 's3') return (
    <>
      <Header onBack={() => go('suppliers')} />
      <Card className="flex flex-col items-center gap-3 py-10 text-center animate-fade-up">
        <span className="grid size-16 place-items-center rounded-full bg-danger-soft text-danger"><CircleX size={30} className="pop" aria-hidden /></span>
        <p className="text-xl font-bold">Supplier didn't confirm</p>
        <p className="text-muted">{s.name} didn't reply in 10 min. Nothing was booked or charged.</p>
        <div className="w-full"><PrimaryBtn onClick={() => go('suppliers')}>Choose another supplier</PrimaryBtn></div>
      </Card>
    </>
  )
  const picked = buildings.filter((b) => order[b.id].on)
  return (
    <>
      <Header title="Booking confirmed" onBack={() => go('suppliers')} />
      <div className="bg-hero relative overflow-hidden rounded-card p-5 pb-12 text-white shadow-float animate-fade-up">
        <div className="relative grid size-14 place-items-center">
          <span className="ripple absolute inset-0 rounded-full border-2 border-white/70" aria-hidden />
          <CircleCheck size={44} className="pop" aria-hidden />
        </div>
        <h2 className="mt-3 text-2xl font-bold">Booking confirmed</h2>
        <p className="text-white/90">{s.name} · {auto === 'Auto-book daily' ? 'repeats daily at 7:00 am' : 'one-time'}</p>
        <Wave />
      </div>
      {picked.map((b, i) => (
        <Card key={b.id} className="animate-fade-up">
          <div className="flex items-center justify-between">
            <p className="font-semibold">{b.name}</p>
            <span className="num rounded-pill bg-surface-2 px-2.5 py-1 text-xs font-semibold">TK-{4821 + i}</span>
          </div>
          <p className="mt-1 text-sm text-muted">{order[b.id].count} × {order[b.id].size} · Arriving 3:00–4:00 pm · {rs(order[b.id].count * (order[b.id].size === 'Full' ? s.priceFull : s.priceHalf))}</p>
          <div className="mt-3"><GhostBtn onClick={() => { say(`${b.name} status link copied`); setPreview(b.name) }}><Share2 size={16} aria-hidden /> Share status link</GhostBtn></div>
        </Card>
      ))}
      <p className="flex items-center gap-2 text-sm text-muted"><MessageCircle size={16} aria-hidden /> We'll notify you 30 min before each arrival, so someone can be at the gate.</p>
      <PrimaryBtn onClick={() => go('dashboard')}>Open dashboard</PrimaryBtn>
      {preview && (
        <div role="dialog" aria-label="What residents see" className="absolute inset-0 z-50 grid place-items-end bg-text/40 p-4" onClick={() => setPreview(null)}>
          <div className="animate-fade-up w-full rounded-card bg-surface p-5" onClick={(e) => e.stopPropagation()}>
            <p className="text-xs font-bold uppercase tracking-wide text-muted">What residents see in WhatsApp</p>
            <div className="mt-3 rounded-control bg-mint-soft p-4">
              <p className="font-bold">{preview} water tanker</p>
              <p className="text-sm">Confirmed · arriving 3:00–4:00 pm</p>
              <p className="mt-1 text-sm" dir="rtl" lang="ur">ٹینکر کی بکنگ ہو گئی · 3 سے 4 بجے تک</p>
              <p className="mt-2 text-xs text-muted">tankernow.pk/s/{preview.slice(-1).toLowerCase()}4821 · updates live</p>
            </div>
            <div className="mt-4"><PrimaryBtn onClick={() => setPreview(null)}>Done</PrimaryBtn></div>
          </div>
        </div>
      )}
    </>
  )
}

/* ---------- 6. Dashboard (failing moment) ---------- */
type DemoState = 'Live' | 'Loading' | 'Empty' | 'Offline'
function Dashboard({ filter, clearFilter, go, say, report }: { filter: BuildingId | null; clearFilter: () => void; go: (s: Screen) => void; say: (t: string) => void; report: (t: Tanker) => void }) {
  const [demo, setDemo] = useState<DemoState>('Live')
  const [notif, setNotif] = useState(true)
  const order = { late: 0, cancelled: 1, normal: 2, arrived: 3 }
  const list = [...tankersToday].filter((t) => !filter || t.building === filter).sort((a, b) => order[a.status] - order[b.status])
  return (
    <>
      {notif && demo !== 'Empty' && (
        <div role="alert" className="animate-slide-down absolute left-3 right-3 top-3 z-50 flex items-start gap-3 rounded-card bg-surface p-4 shadow-float">
          <span className="pulse-warn grid size-10 shrink-0 place-items-center rounded-full bg-warning-soft text-warning"><Bell size={18} aria-hidden /></span>
          <div className="flex-1 text-sm"><p className="font-semibold">Block A tanker is 35 min late</p><p className="text-muted">Hydrant queue · new ETA 2:50 pm</p></div>
          <button aria-label="Dismiss notification" onClick={() => setNotif(false)} className="grid size-11 place-items-center rounded-full hover:bg-surface-2"><X size={18} /></button>
        </div>
      )}
      <Header right={<span className="relative"><IconBtn label="Notifications, 2 new" onClick={() => setNotif(true)}><Bell size={20} /></IconBtn><span className="pulse-pink absolute right-0.5 top-0.5 grid size-5 place-items-center rounded-full bg-accent text-[10px] font-bold text-white" aria-hidden>2</span></span>} />
      <div>
        <p className="text-muted">Today · 28 Nov</p>
        <h1 className="text-[34px] font-bold leading-tight tracking-tight">All <span className="text-accent-strong">tankers</span></h1>
      </div>
      {(demo === 'Live' || demo === 'Offline') && <LiveRoute eta="Block A · 45 min away" label="KHI-TK-3302 · Waqar · on the way" />}
      <div className="flex gap-2 overflow-x-auto" aria-label="Demo state (prototype only)">
        {(['Live', 'Loading', 'Empty', 'Offline'] as DemoState[]).map((d) => (
          <button key={d} onClick={() => setDemo(d)} aria-pressed={demo === d}
            className={`min-h-9 shrink-0 rounded-pill px-3 text-xs font-semibold ${demo === d ? 'bg-text text-white' : 'bg-surface text-muted'}`}>{d}</button>
        ))}
      </div>
      {filter && (
        <div className="flex items-center justify-between rounded-pill bg-primary-soft py-1 pl-4 pr-1 text-sm font-semibold text-primary">
          Showing Block {filter} only
          <button onClick={clearFilter} className="min-h-10 rounded-pill bg-surface px-4">Show all</button>
        </div>
      )}
      {demo === 'Offline' && <div className="flex items-center gap-2 rounded-control bg-surface-2 p-3 text-sm"><WifiOff size={16} aria-hidden /> No internet. Showing last update 2:14 pm.</div>}
      {demo === 'Loading' && <div aria-busy className="flex flex-col gap-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-40" />)}</div>}
      {demo === 'Empty' && (
        <Card className="flex flex-col items-center gap-3 py-10 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-primary-soft text-primary"><Truck size={26} aria-hidden /></span>
          <p className="font-semibold">No tankers on the way</p>
          <p className="text-sm text-muted">Book now or turn on auto-book.</p>
          <div className="w-full"><PrimaryBtn onClick={() => go('book')}>Book tankers</PrimaryBtn></div>
        </Card>
      )}
      {(demo === 'Live' || demo === 'Offline') && (
        <section className="flex flex-col gap-3">
          {list.map((t, i) => <div key={t.id} className="animate-fade-up" style={stagger(i)}><TankerCard t={t} say={say} go={go} report={report} /></div>)}
        </section>
      )}
    </>
  )
}

function TankerCard({ t, say, go, report }: { t: Tanker; say: (s: string) => void; go: (s: Screen) => void; report: (t: Tanker) => void }) {
  const b = buildings.find((x) => x.id === t.building)!
  const bg = t.status === 'late' ? 'bg-warning-soft' : t.status === 'cancelled' ? 'bg-danger-soft' : 'bg-surface'
  return (
    <article className={`lift rounded-card border-l-[6px] p-4 shadow-card ${bg} ${buildingTheme[t.building].bar}`} aria-label={`${b.name} tanker ${t.plate}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className={`grid size-6 place-items-center rounded-full text-xs font-bold text-white ${buildingTheme[t.building].solid}`} aria-hidden>{t.building}</span>
            <p className="font-semibold">{b.name}</p>
            {t.auto && <span className="inline-flex items-center gap-1 rounded-pill bg-accent-soft px-2 py-0.5 text-[11px] font-bold text-accent-strong"><Zap size={10} aria-hidden />Auto</span>}
          </div>
          <p className="num text-sm text-muted">{t.plate} · {t.size}</p>
        </div>
        {t.status === 'late' && <span className="pulse-warn inline-flex items-center gap-1 rounded-pill bg-white px-2.5 py-1 text-xs font-bold text-warning"><TriangleAlert size={12} aria-hidden /> Late</span>}
        {t.status === 'cancelled' && <span className="inline-flex items-center gap-1 rounded-pill bg-white px-2.5 py-1 text-xs font-bold text-danger"><CircleX size={12} aria-hidden /> Cancelled</span>}
        {t.status === 'arrived' && <span className="inline-flex items-center gap-1 rounded-pill bg-success-soft px-2.5 py-1 text-xs font-bold text-success"><CircleCheck size={12} aria-hidden /> Arrived</span>}
      </div>
      {t.status === 'arrived' && (
        <p className="mt-3 flex items-center gap-2 rounded-control bg-success-soft px-3 py-2 text-sm font-semibold text-success"><Droplets size={15} aria-hidden /> 6,000 gal delivered · full load confirmed by meter photo</p>
      )}
      <div className="hidden">
        {t.status === 'normal' && <span className="num inline-flex items-center gap-2 text-right text-sm font-bold text-primary"><span className="pulse-dot size-2.5 rounded-full bg-primary" aria-hidden />{t.eta}</span>}
      </div>

      {t.status === 'late' && <p className="mt-3 text-sm font-medium text-warning">{t.lateMin} min late: {t.reason} · new ETA {t.eta}<br /><span className="text-text/80">Notification sent to you</span></p>}
      {t.status === 'cancelled' && <p className="mt-3 text-sm font-medium text-danger">Cancelled by supplier ({t.supplier})<br /><span className="text-text/80">Notification sent to you · nothing rebooked</span></p>}

      {t.status !== 'cancelled' && <div className="mt-4"><StatusSteps step={t.step} tone={t.status === 'late' ? 'warning' : 'primary'} /></div>}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {t.status !== 'cancelled' && t.status !== 'arrived' && (
          <a href="tel:0000000000" onClick={(e) => { e.preventDefault(); say(`Calling ${t.driver}`) }} aria-label={`Call driver ${t.driver}`}
            className="flex min-h-11 items-center gap-2 rounded-pill bg-white px-3 text-sm font-semibold"><Phone size={15} aria-hidden /> {t.driver.split(' ')[0]}</a>
        )}
        {t.status === 'late' && <GhostBtn onClick={() => say('Update sent to Block A WhatsApp group')}><Share2 size={15} aria-hidden /> Share update</GhostBtn>}
        {t.status === 'cancelled' && <GhostBtn onClick={() => go('book')}><Truck size={15} aria-hidden /> Book another</GhostBtn>}
        <button onClick={() => report(t)} className="ml-auto min-h-11 px-2 text-sm font-semibold text-muted underline-offset-2 hover:underline">Report a problem</button>
      </div>
    </article>
  )
}

/* ---------- 7. Monthly report ---------- */
function MonthlyReport({ say }: { say: (t: string) => void }) {
  const pct = Math.round((report.totalSpend / report.budget) * 100)
  return (
    <>
      <Header right={<IconBtn label="Download PDF" onClick={() => say('PDF ready (demo)')}><Download size={20} /></IconBtn>} />
      <div>
        <p className="text-muted">{report.month} · 3 buildings</p>
        <h1 className="text-[34px] font-bold leading-tight tracking-tight">Monthly report</h1>
      </div>
      <div className="bg-hero relative overflow-hidden rounded-card p-5 pb-12 text-white shadow-float animate-fade-up">
        <p className="text-sm text-white/85">Total spend</p>
        <p className="text-4xl font-bold">Rs <CountUp to={report.totalSpend} /></p>
        <div className="mt-4 h-3 rounded-pill bg-white/25" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Budget used">
          <div className="grow-x h-full rounded-pill bg-white" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-sm text-white/90">{pct}% of {rs(report.budget)} budget</p>
        <Wave />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {([['Tankers', report.tankers, ''], ['Gallons', report.gallons, ''], ['On time', report.onTime, '%']] as const).map(([k, v, suf], i) => (
          <div key={k} className="animate-fade-up" style={stagger(i)}><div className={`rounded-card p-3 text-center shadow-card ${['bg-sky-soft', 'bg-mint-soft', 'bg-accent-soft'][i]}`}><p className={`text-xl font-bold ${['text-[#0B6E9E]', 'text-success', 'text-accent-strong'][i]}`}><CountUp to={v} />{suf}</p><p className="text-xs font-semibold text-text/70">{k}</p></div></div>
        ))}
      </div>
      <Card>
        <h2 className="mb-4 font-semibold">Tankers by building</h2>
        <div className="flex h-36 items-end justify-around gap-4" role="img" aria-label="Tankers per building: Block A 34, Block B 28, Block C 22">
          {report.perBuilding.map((r, i) => (
            <div key={r.name} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <span className="num text-sm font-bold">{r.tankers}</span>
              <div className={`${['bg-hero', 'bg-hero-mint', 'bg-hero-pink'][i]} fill-up relative w-full overflow-hidden rounded-t-[14px]`} style={{ height: `${(r.tankers / 34) * 100}%`, ...stagger(i) }}><Wave opacity={0.25} className="h-6" /></div>
              <span className="text-xs font-semibold text-muted">{r.name}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="mb-2 font-semibold">By building</h2>
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs text-muted"><th className="py-1 font-medium">Building</th><th className="font-medium">Tankers</th><th className="font-medium">Gallons</th><th className="font-medium">Late</th><th className="text-right font-medium">Spend</th></tr></thead>
          <tbody>{report.perBuilding.map((r) => (
            <tr key={r.name} className="border-t border-border"><td className="py-2 font-semibold">{r.name}</td><td className="num">{r.tankers}</td><td className="num">{(r.gallons / 1000).toLocaleString()}k</td><td className="num">{r.late}</td><td className="num text-right font-semibold">{rs(r.spend)}</td></tr>
          ))}</tbody>
        </table>
      </Card>
      <Card>
        <h2 className="mb-2 font-semibold">Suppliers</h2>
        {report.suppliers.map((s) => (
          <div key={s.name} className="flex items-center justify-between border-t border-border py-2 text-sm first:border-0">
            <span><span className="block font-semibold">{s.name}</span><span className="text-muted">{s.trips} trips · avg {rs(s.avg)}</span></span>
            <span className={`num font-bold ${s.onTime < 85 ? 'text-warning' : 'text-success'}`}>{s.onTime}% on time</span>
          </div>
        ))}
      </Card>
      <Card className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-primary-soft text-primary"><Receipt size={20} aria-hidden /></span>
        <p className="text-sm"><span className="font-semibold">{report.complaints.total} complaints</span> · {report.complaints.resolved} resolved · {rs(report.complaints.refunded)} refunded</p>
      </Card>
      <Card>
        <h2 className="mb-2 font-semibold">Receipts</h2>
        {report.receipts.map((r, i) => (
          <button key={i} onClick={() => say(`Receipt · ${r.building} · ${r.date}`)} className="flex min-h-12 w-full items-center gap-3 border-t border-border py-2 text-left text-sm first:border-0">
            <Receipt size={16} className="text-muted" aria-hidden />
            <span className="flex-1"><span className="font-semibold">{r.building}</span> · {r.date}<span className="num block text-xs text-muted">{r.plate}</span></span>
            <span className="num font-bold">{rs(r.price)}</span>
          </button>
        ))}
      </Card>
      <PrimaryBtn onClick={() => say('Report shared with the union')}><Send size={18} aria-hidden /> Share with union</PrimaryBtn>
    </>
  )
}

/* ---------- 8. Help & complaints ---------- */
function Help({ go, say }: { go: (s: Screen) => void; say: (t: string) => void }) {
  return (
    <>
      <Header />
      <h1 className="text-[34px] font-bold leading-tight tracking-tight">Help & complaints</h1>
      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => say('Calling 0800-TANKER')} className="bg-hero rounded-card p-4 text-left text-white shadow-float"><Phone size={22} aria-hidden /><p className="mt-3 font-semibold">Call helpline</p><p className="text-sm text-white/85">0800-TANKER · 8am–10pm</p></button>
        <button onClick={() => say('Opening WhatsApp support')} className="bg-hero-mint press rounded-card p-4 text-left text-white shadow-float"><MessageCircle size={22} aria-hidden /><p className="mt-3 font-semibold">WhatsApp support</p><p className="text-sm text-white/90">Reply in minutes</p></button>
      </div>
      <button onClick={() => go('book')} className="flex items-center gap-3 rounded-card bg-danger-soft p-4 text-left">
        <Siren size={22} className="text-danger" aria-hidden /><span><span className="block font-semibold text-danger">No water for a building today?</span><span className="text-sm text-text/80">Priority booking with the nearest supplier</span></span>
      </button>
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">My complaints</h2>
        {complaints.map((c) => (
          <Card key={c.id} className="flex items-center justify-between gap-3">
            <span><span className="num text-xs text-muted">{c.id}</span><span className="block font-semibold">{c.title}</span><span className="text-sm text-muted">{c.note}</span></span>
            <span className={`shrink-0 rounded-pill px-2.5 py-1 text-xs font-bold ${c.status === 'Resolved' ? 'bg-success-soft text-success' : 'bg-primary-soft text-primary'}`}>{c.status}</span>
          </Card>
        ))}
      </section>
    </>
  )
}

function Problem({ tanker, go }: { tanker: Tanker | null; go: (s: Screen) => void }) {
  const issues = ["Didn't arrive", 'Late', 'Short fill', 'Charged more than agreed', 'Dirty water', 'Driver behaviour', 'Other'] as const
  const [issue, setIssue] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const t = tanker ?? tankersToday[0]
  const b = buildings.find((x) => x.id === t.building)!
  if (sent) return (
    <>
      <Header onBack={() => go('dashboard')} />
      <Card className="flex flex-col items-center gap-3 py-10 text-center animate-fade-up">
        <span className="grid size-14 place-items-center rounded-full bg-success-soft text-success"><CircleCheck size={28} aria-hidden /></span>
        <p className="text-xl font-bold">Complaint received</p>
        <p className="num text-muted">Ticket CMP-1042 · We'll reply within 2 hours</p>
        <div className="w-full"><PrimaryBtn onClick={() => go('help')}>See my complaints</PrimaryBtn></div>
      </Card>
    </>
  )
  return (
    <>
      <Header title="Report a problem" onBack={() => go('dashboard')} />
      <Card className="text-sm"><p className="font-semibold">{b.name} · {t.bookingId}</p><p className="num text-muted">{t.supplier} · {t.plate}</p></Card>
      <fieldset>
        <legend className="mb-3 font-semibold">What went wrong?</legend>
        <div className="flex flex-wrap gap-2">
          {issues.map((i) => (
            <button key={i} onClick={() => setIssue(i)} aria-pressed={issue === i}
              className={`min-h-11 rounded-pill px-4 text-sm font-medium ${issue === i ? 'bg-primary text-on-primary' : 'bg-surface text-text shadow-card'}`}>{i}</button>
          ))}
        </div>
      </fieldset>
      <label className="flex flex-col gap-2 text-sm font-semibold">Note (optional)
        <textarea rows={3} placeholder="e.g. Tank was only half full" className="rounded-control border border-border bg-surface p-3 font-normal" />
      </label>
      <button className="flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-primary"><Camera size={18} aria-hidden /> Add a photo</button>
      <PrimaryBtn disabled={!issue} onClick={() => setSent(true)}><Send size={18} aria-hidden /> Send complaint</PrimaryBtn>
    </>
  )
}

void CalendarClock


/* ---------- 0. Onboarding ---------- */
function Intro({ onDone }: { onDone: () => void }) {
  const slides = [
    { icon: Zap, title: 'Book once, water every day', body: 'Set auto-book for all your buildings. Tankers are booked at 7:00 am, no calls.' },
    { icon: Truck, title: 'See every tanker live', body: 'Know which tanker is going where, and get a notification 30 min before it arrives or if it is late.' },
    { icon: ChartColumn, title: 'Proof for the union', body: 'Every delivery is saved. One monthly report shows tankers, gallons and spend.' },
  ]
  const [i, setI] = useState(0)
  const S = slides[i]
  return (
    <div className="flex flex-1 flex-col gap-6 pt-4">
      <div className="flex justify-end"><button onClick={onDone} className="min-h-11 px-3 text-sm font-semibold text-muted">Skip</button></div>
      <div key={i} className="bg-hero relative grid h-72 place-items-center overflow-hidden rounded-card text-white shadow-float animate-fade-up">
        <div className="relative grid size-28 place-items-center">
          <span className="ripple absolute inset-0 rounded-full border-2 border-white/60" aria-hidden />
          <span className="ripple absolute inset-0 rounded-full border-2 border-white/60" style={{ animationDelay: '1.2s' }} aria-hidden />
          <span className="grid size-20 place-items-center rounded-full bg-white/20"><S.icon size={40} className="floaty" aria-hidden /></span>
        </div>
        <span className="absolute left-5 top-5 rounded-pill bg-accent px-3 py-1 text-xs font-bold">{i + 1} of 3</span>
        <Wave />
      </div>
      <div key={'t' + i} className="animate-fade-up">
        <h1 className="text-[32px] font-bold leading-tight tracking-tight">{S.title}</h1>
        <p className="mt-2 text-muted">{S.body}</p>
      </div>
      <div className="mt-auto flex items-center justify-between gap-4 pb-6">
        <div className="flex gap-2" aria-label={`Step ${i + 1} of 3`}>
          {slides.map((_, k) => <span key={k} className={`h-2 rounded-pill transition-all ${k === i ? 'w-8 bg-primary' : 'w-2 bg-border'}`} />)}
        </div>
        <div className="w-40"><PrimaryBtn onClick={() => (i < 2 ? setI(i + 1) : onDone())}>{i < 2 ? 'Next' : 'Get started'}</PrimaryBtn></div>
      </div>
    </div>
  )
}

function PhoneEntry({ go }: { go: (s: Screen) => void }) {
  const [phone, setPhone] = useState('0300 1234567')
  return (
    <>
      <Header onBack={() => go('signin')} />
      <h1 className="text-[32px] font-bold leading-tight tracking-tight">Your phone number</h1>
      <p className="text-muted">We'll send a 4-digit code by SMS.</p>
      <label className="flex flex-col gap-2 text-sm font-semibold">Mobile number
        <span className="flex items-center gap-2 rounded-control border border-border bg-surface px-4 focus-within:ring-2 focus-within:ring-primary">
          <span className="text-muted">+92</span>
          <input inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="min-h-14 flex-1 bg-transparent text-lg font-semibold outline-none" />
        </span>
      </label>
      <PrimaryBtn disabled={phone.replace(/\D/g, '').length < 10} onClick={() => go('otp')}>Send code</PrimaryBtn>
    </>
  )
}

function Otp({ go }: { go: (s: Screen) => void }) {
  const [code, setCode] = useState('')
  const [err, setErr] = useState(false)
  return (
    <>
      <Header onBack={() => go('phone')} />
      <h1 className="text-[32px] font-bold leading-tight tracking-tight">Enter the code</h1>
      <p className="text-muted">Sent to +92 300 1234567. (Demo: any 4 digits.)</p>
      <label className="sr-only" htmlFor="otp">4-digit code</label>
      <div className="relative">
        <input id="otp" inputMode="numeric" maxLength={4} value={code} autoFocus
          onChange={(e) => { setErr(false); setCode(e.target.value.replace(/\D/g, '').slice(0, 4)) }}
          className="absolute inset-0 opacity-0" />
        <div className="grid grid-cols-4 gap-3" aria-hidden>
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className={`num grid h-16 place-items-center rounded-control bg-surface text-2xl font-bold shadow-card ${code.length === k ? 'ring-2 ring-primary' : ''}`}>{code[k] ?? ''}</span>
          ))}
        </div>
      </div>
      {err && <p className="text-sm text-danger">Enter all 4 digits.</p>}
      <PrimaryBtn onClick={() => (code.length === 4 ? go('setup') : setErr(true))}>Verify</PrimaryBtn>
      <button className="min-h-11 text-sm font-semibold text-primary">Resend code</button>
    </>
  )
}

function SetupBuildings({ onDone }: { onDone: () => void }) {
  const [list, setList] = useState(buildings.map((b) => ({ name: b.name, address: b.address, tank: String(b.tankGallons) })))
  return (
    <>
      <div className="pt-2">
        <span className="rounded-pill bg-accent-soft px-3 py-1 text-xs font-bold text-accent-strong">Step 2 of 2</span>
        <h1 className="mt-3 text-[32px] font-bold leading-tight tracking-tight">Add your buildings</h1>
        <p className="mt-1 text-muted">We filled in what we found. Check and edit.</p>
      </div>
      {list.map((b, i) => (
        <div key={i} className="animate-fade-up" style={stagger(i)}>
          <Card className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-primary-soft text-primary"><Building2 size={20} aria-hidden /></span>
              <label className="flex-1 text-xs font-semibold text-muted">Building name
                <input value={b.name} onChange={(e) => setList(list.map((x, k) => (k === i ? { ...x, name: e.target.value } : x)))} className="block min-h-10 w-full bg-transparent text-base font-semibold text-text outline-none" />
              </label>
            </div>
            <label className="text-xs font-semibold text-muted">Address
              <input value={b.address} onChange={(e) => setList(list.map((x, k) => (k === i ? { ...x, address: e.target.value } : x)))} className="mt-1 block min-h-11 w-full rounded-control bg-surface-2 px-3 text-sm text-text outline-none focus:ring-2 focus:ring-primary" />
            </label>
            <label className="text-xs font-semibold text-muted">Tank size (gallons)
              <input inputMode="numeric" value={b.tank} onChange={(e) => setList(list.map((x, k) => (k === i ? { ...x, tank: e.target.value } : x)))} className="mt-1 block min-h-11 w-full rounded-control bg-surface-2 px-3 text-sm text-text outline-none focus:ring-2 focus:ring-primary" />
            </label>
          </Card>
        </div>
      ))}
      <GhostBtn onClick={() => setList([...list, { name: `Block ${String.fromCharCode(65 + list.length)}`, address: '', tank: '8000' }])}><Plus size={16} aria-hidden /> Add another building</GhostBtn>
      <PrimaryBtn onClick={onDone}>Save {list.length} buildings</PrimaryBtn>
    </>
  )
}
