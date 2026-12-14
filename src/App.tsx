import { Fragment, useEffect, useRef, useState } from 'react'
import { usePortfolioData } from './hooks/usePortfolioData'
import AdminDashboard from './admin/AdminDashboard'
import Testimonials from './components/Testimonials'
import { Menu, X, Download, ChevronDown, ArrowUpRight } from 'lucide-react'
import {
  PortfolioData,
  ProjectItem,
  ExperienceItem,
  SkillGroup,
  EducationItem,
  LanguageItem,
} from './types/portfolio'

// ── Design tokens ──────────────────────────────────────────────────────────
const T = {
  void: '#0C0B09',
  panel: '#181613',
  ivory: '#F2EEE6',
  brass: '#D4A94E',
  brassDim: '#7A6235',
  grey: '#9A958C',
}

const mono = { fontFamily: "'JetBrains Mono', monospace" } as const
const serif = { fontFamily: "'Fraunces', serif" } as const
const sans = { fontFamily: "'Inter', sans-serif" } as const
// Strong ease-out: fast start, soft landing — shared by every entrance.
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

// ── Reduced-motion detection ───────────────────────────────────────────────
function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// ── Reveal hook ────────────────────────────────────────────────────────────
function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (prefersReducedMotion()) { setVisible(true); return }
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

// ── Fade-rise / fade helpers ───────────────────────────────────────────────
function fadeRise(visible: boolean, delay = 0, rise = 14, duration = 520): React.CSSProperties {
  if (prefersReducedMotion()) return {}
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : `translateY(${rise}px)`,
    transition: `opacity ${duration}ms ${EASE} ${delay}ms, transform ${duration}ms ${EASE} ${delay}ms`,
  }
}
function fadeOnly(visible: boolean, delay = 0, duration = 420): React.CSSProperties {
  if (prefersReducedMotion()) return {}
  return {
    opacity: visible ? 1 : 0,
    transition: `opacity ${duration}ms ${EASE} ${delay}ms`,
  }
}

// ── Stat count-up ──────────────────────────────────────────────────────────
function useCountUp(target: string, running: boolean, duration = 900) {
  const [display, setDisplay] = useState(prefersReducedMotion() ? target : '0')
  useEffect(() => {
    if (!running || prefersReducedMotion()) { setDisplay(target); return }
    const num = parseFloat(target.replace(/[^0-9.]/g, ''))
    const suffix = target.replace(/[0-9.]/g, '')
    if (isNaN(num)) { setDisplay(target); return }
    const start = performance.now()
    let raf: number
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(eased * num) + suffix)
      if (t < 1) raf = requestAnimationFrame(step)
      else setDisplay(target)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [running, target, duration])
  return display
}

// ── VU Level Meter ─────────────────────────────────────────────────────────
function StatLabel({ value, label, running, delay, isHot, isMid }: {
  value: string; label: string; running: boolean; delay: number; isHot: boolean; isMid: boolean
}) {
  const displayed = useCountUp(value, running, 900)
  const rm = prefersReducedMotion()
  return (
    <div
      className="meter-stat-label"
      style={{
        textAlign: 'center', marginBottom: '4px',
        opacity: rm || running ? 1 : 0,
        transition: rm ? undefined : `opacity 400ms ease-out ${delay}ms`,
      }}
    >
      <div style={{ ...mono, fontSize: '14px', fontWeight: 600, color: isHot ? T.brass : isMid ? T.ivory : T.grey, lineHeight: 1.1, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
        {displayed}
      </div>
      <div style={{ ...mono, fontSize: '10px', color: T.grey, letterSpacing: '0.02em', lineHeight: 1.25, marginTop: '4px', textTransform: 'uppercase' }}>
        {label}
      </div>
    </div>
  )
}

function LevelMeter({ running, stats }: { running: boolean; stats: PortfolioData['hero']['meterStats'] }) {
  const [settled, setSettled] = useState(false)
  const rm = prefersReducedMotion()
  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => setSettled(true), rm ? 0 : 900)
    return () => clearTimeout(t)
  }, [running, rm])

  const meterStats = stats || []

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', padding: '12px 0 0', minHeight: '180px', position: 'relative' }}>
      {/* Scale — decorative */}
      <div aria-hidden style={{ position: 'absolute', left: 0, bottom: 0, height: '96px', width: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {['+6', '0', '-6', '-12', '-∞'].map((v) => (
          <span key={v} style={{ ...mono, fontSize: '9px', color: T.grey, opacity: 0.6, lineHeight: 1 }}>{v}</span>
        ))}
      </div>
      {/* Bars */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', paddingLeft: '30px', width: '100%' }}>
        {meterStats.map((s, i) => {
          const isHot = s.height > 85
          const isMid = s.height > 65 && !isHot
          return (
            <div key={i} className="meter-bar-wrap" style={{ flex: '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' }}>
              <StatLabel value={s.value} label={s.label} running={running} delay={i * 60} isHot={isHot} isMid={isMid} />
              <div aria-hidden style={{ width: '20px', height: '96px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  height: `${s.height}%`,
                  background: isHot
                    ? `linear-gradient(to top, ${T.brass}, #E8C870)`
                    : isMid
                      ? `linear-gradient(to top, ${T.brassDim}, #9A7D45)`
                      : `linear-gradient(to top, #4A3D24, rgba(74,61,36,0.6))`,
                  borderRadius: '2px',
                  transformOrigin: 'bottom',
                  animation: settled
                    ? `meter-idle ${2.2 + i * 0.3}s ${i * 0.1}s ease-in-out infinite`
                    : running
                      ? `meter-settle 0.8s ${i * 40}ms ease-out both`
                      : undefined,
                }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Header ─────────────────────────────────────────────────────────────────
function Header({ hero, navItems }: { hero: PortfolioData['hero']; navItems: string[] }) {
  const [loaded, setLoaded] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const rm = prefersReducedMotion()
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60)
    return () => clearTimeout(t)
  }, [])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // Scrollspy: highlight the section that crosses the upper third of the viewport.
  const [active, setActive] = useState('')
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-30% 0px -65% 0px' }
    )
    navItems.forEach((n) => { const el = document.getElementById(n.toLowerCase()); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [navItems.join()])

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled || menuOpen ? T.panel : 'rgba(12,11,9,0.88)',
      backdropFilter: 'blur(12px)',
      borderBottom: scrolled || menuOpen ? `1px solid rgba(242,238,230,0.10)` : `1px solid rgba(242,238,230,0.06)`,
      ...(rm ? {} : { opacity: loaded ? 1 : 0, transition: 'opacity 300ms ease-out, background 200ms, border-color 200ms' }),
    }}>
      <div className="header-inner" style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 28px', height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#/" style={{ textDecoration: 'none', minWidth: 0, flex: '1 1 auto', marginRight: '12px' }}>
          <span className="header-brand" style={{ ...mono, fontSize: '12px', color: T.ivory, letterSpacing: '0.08em', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>
            {hero.name}<span className="header-title">&nbsp;&nbsp;—&nbsp;&nbsp;{hero.title}</span>
          </span>
        </a>
        <nav className="site-nav" aria-label="Primary" style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="link-underline nav-link"
              aria-current={active === item.toLowerCase() ? 'location' : undefined}
              style={{ ...sans, fontSize: '12px', letterSpacing: '0.06em', textTransform: 'uppercase' as const }}
            >
              {item}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={20} color={T.ivory} aria-hidden /> : <Menu size={20} color={T.ivory} aria-hidden />}
        </button>
      </div>
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="mobile-nav"
          style={{
            borderTop: `1px solid rgba(242,238,230,0.08)`,
            padding: '4px 18px 14px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="nav-link"
              aria-current={active === item.toLowerCase() ? 'location' : undefined}
              style={{
                ...sans, fontSize: '15px', letterSpacing: '0.04em',
                textTransform: 'uppercase' as const, minHeight: '48px',
                display: 'flex', alignItems: 'center',
                borderBottom: `1px solid rgba(242,238,230,0.05)`,
              }}
            >
              {item}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

// ── Hero ───────────────────────────────────────────────────────────────────
function Hero({ hero }: { hero: PortfolioData['hero'] }) {
  const [phase, setPhase] = useState(0)
  const rm = prefersReducedMotion()
  useEffect(() => {
    if (rm) { setPhase(4); return }
    const ts = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 400),
      setTimeout(() => setPhase(3), 500),
      setTimeout(() => setPhase(4), 600),
    ]
    return () => ts.forEach(clearTimeout)
  }, [rm])

  return (
    <section className="hero-section" style={{ padding: '130px 28px 100px', maxWidth: '1080px', margin: '0 auto', position: 'relative' }}>
      <div aria-hidden style={{
        position: 'absolute', top: '10%', right: '0', width: '560px', height: '560px', maxWidth: '90vw',
        borderRadius: '50%', background: `radial-gradient(circle, ${T.brassDim} 0%, transparent 70%)`,
        animation: 'glow-bloom 6s ease-in-out infinite', pointerEvents: 'none', zIndex: 0,
      }} />
      <div className="hero-grid" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr auto', gap: '60px', alignItems: 'start' }}>
        <div style={{ maxWidth: '560px' }}>
          {hero.availableForWork !== false && hero.statusText && (
            <div style={{ ...fadeRise(phase >= 1, 0, 16, 600), ...mono, fontSize: '11px', color: T.brass, letterSpacing: '0.15em', marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ display: 'inline-block', width: '7px', height: '7px', borderRadius: '50%', background: T.brass, animation: 'live-pulse 1.8s ease-in-out infinite', flexShrink: 0 }} />
              {hero.statusText}
            </div>
          )}
          <h1 style={{ ...fadeRise(phase >= 1, 0, 16, 600), ...serif, fontSize: 'clamp(30px, 4.5vw, 56px)', fontWeight: 600, color: T.ivory, lineHeight: 1.1, margin: '0 0 24px', letterSpacing: '-0.02em' }}>
            {hero.heroTitle}
          </h1>
          <p style={{ ...fadeRise(phase >= 2, 0, 14, 560), ...sans, fontSize: '16px', color: T.grey, lineHeight: 1.7, margin: '0 0 40px', fontWeight: 400, maxWidth: '62ch' }}>
            {hero.heroBio}
          </p>
          <div style={{ ...fadeRise(phase >= 3, 0, 12, 520), display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href={`mailto:${hero.email}`}
              className="btn-primary"
              style={{ ...sans, fontSize: '14px', fontWeight: 600, color: '#0C0B09', background: T.brass, padding: '0 26px', border: `1px solid ${T.brass}`, letterSpacing: '0.01em' }}
            >
              Email Yazan
            </a>
            <a
              href={hero.cvUrl.startsWith('data:') ? hero.cvUrl : `${import.meta.env.BASE_URL}${hero.cvUrl}`}
              download="Yazan-Alshikh-CV.pdf"
              className="btn-ghost"
              style={{ ...sans, fontSize: '14px', fontWeight: 500, color: T.ivory, background: 'transparent', padding: '0 22px', border: `1px solid rgba(242,238,230,0.24)`, gap: '8px' }}
            >
              <Download size={16} aria-hidden />
              Download CV
            </a>
            <a
              href={`tel:${hero.phone}`}
              className="btn-ghost"
              aria-label={`Call ${hero.phone}`}
              style={{ ...mono, fontSize: '13px', color: T.ivory, background: 'transparent', padding: '0 20px', border: `1px solid rgba(242,238,230,0.24)`, letterSpacing: '0.02em', fontVariantNumeric: 'tabular-nums' }}
            >
              {hero.phone}
            </a>
          </div>
        </div>
        {/* Meter panel */}
        <div className="hero-meter-panel meter-panel-glow" role="group" aria-label="Career at a glance" style={{ ...fadeRise(phase >= 3, 60, 12, 500), background: T.panel, border: `1px solid rgba(242,238,230,0.07)`, borderRadius: '4px', padding: '18px 20px 16px', width: '380px' }}>
          <div style={{ ...mono, fontSize: '10px', color: T.grey, letterSpacing: '0.15em', marginBottom: '4px', display: 'flex', justifyContent: 'space-between' }}>
            <span>SIGNAL MONITOR</span>
            <span aria-hidden>CH 1–5</span>
          </div>
          <LevelMeter running={phase >= 4} stats={hero.meterStats} />
          <div aria-hidden style={{ ...mono, fontSize: '10px', color: T.grey, opacity: 0.6, marginTop: '14px', paddingTop: '10px', borderTop: '1px solid rgba(242,238,230,0.06)', letterSpacing: '0.1em', display: 'flex', gap: '14px' }}>
            <span><span style={{ color: T.brass }}>●</span> REC</span><span>● LIVE</span><span>○ MUTE</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Divider ────────────────────────────────────────────────────────────────
function Divider() {
  return <div className="section-pad" style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 28px', borderTop: `1px solid rgba(242,238,230,0.06)` }} />
}

// ── Experience Component ───────────────────────────────────────────────────
function ChannelStrip({ exp, index, total }: { exp: ExperienceItem; index: number; total: number }) {
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const { ref, visible } = useReveal(0.1)
  const rm = prefersReducedMotion()
  const gainPct = exp.current ? 92 : Math.max(30, 78 - index * 14)

  return (
    <div
      ref={ref}
      className="channel-strip"
      tabIndex={0}
      role="button"
      aria-expanded={open}
      style={{
        background: T.panel,
        border: `1px solid rgba(242,238,230,0.05)`,
        cursor: 'pointer',
        display: 'grid',
        gridTemplateColumns: '34px 1fr',
        opacity: rm || visible ? 1 : 0,
        ...(rm ? {} : {
          transform: visible ? 'translateY(0)' : 'translateY(12px)',
          transition: `opacity 500ms ease-out ${index * 70}ms, transform 500ms ease-out ${index * 70}ms, box-shadow 180ms ease-out, background-color 180ms ease-out`,
        }),
      }}
      onClick={() => setOpen(!open)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(!open) } }}
    >
      <div style={{
        borderRight: `1px solid rgba(242,238,230,0.06)`,
        background: 'rgba(0,0,0,0.18)',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '14px 0', position: 'relative',
      }}>
        <div
          className="channel-led"
          style={{
            width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0, marginBottom: '10px',
            background: exp.current ? T.brass : 'rgba(154,149,140,0.4)',
            boxShadow: exp.current ? `0 0 6px rgba(212,169,78,0.7)` : 'none',
          }}
        />
        <div style={{ flex: 1, width: '3px', background: 'rgba(242,238,230,0.07)', borderRadius: '2px', position: 'relative', minHeight: '64px' }}>
          <div
            className="channel-rail-fill"
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: rm || visible ? `${gainPct}%` : '0%',
              borderRadius: '2px',
              background: exp.current
                ? `linear-gradient(to top, ${T.brass}, #E8C870)`
                : `linear-gradient(to top, ${T.brassDim}, rgba(122,98,53,0.5))`,
            }}
          />
        </div>
        <span aria-hidden style={{ ...mono, fontSize: '10px', color: T.grey, marginTop: '10px', letterSpacing: '0.05em' }}>
          {String(total - index).padStart(2, '0')}
        </span>
      </div>

      <div>
        <div className="channel-row" style={{ padding: '22px 24px', display: 'grid', gridTemplateColumns: '1fr auto', gap: '20px', alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px', flexWrap: 'wrap' }}>
              {exp.current && (
                <span style={{ ...mono, fontSize: '10px', color: T.brass, letterSpacing: '0.15em', border: `1px solid rgba(212,169,78,0.4)`, padding: '2px 7px' }}>LIVE</span>
              )}
              <span style={{ ...serif, fontSize: '18px', fontWeight: 600, color: T.ivory }}>{exp.role}</span>
              <span style={{ ...sans, fontSize: '15px', color: T.grey, fontWeight: 400 }}>{exp.company}</span>
            </div>
            <p style={{ ...sans, fontSize: '14px', color: T.grey, margin: '6px 0 0', lineHeight: 1.55, fontWeight: 400 }}>
              {exp.scope}
            </p>
          </div>
          <div className="channel-date-row" style={{
            display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0,
            ...(rm ? {} : {
              opacity: visible ? 1 : 0,
              transition: `opacity 400ms ease-out ${index * 70 + 100}ms, color 160ms ease-out`,
            }),
          }}>
            <span style={{ ...mono, fontSize: '12px', color: hovered ? T.ivory : T.grey, letterSpacing: '0.04em', whiteSpace: 'nowrap', transition: 'color 160ms ease-out', fontVariantNumeric: 'tabular-nums' }}>
              {exp.period}
            </span>
            <ChevronDown size={18} aria-hidden className="channel-chevron" color={T.grey} style={{ transform: open ? 'rotate(180deg)' : 'none' }} />
          </div>
        </div>

        {/* Always mounted so height can animate; inert keeps hidden links out of tab order. */}
        <div className="exp-collapse" data-open={open} inert={!open}>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ padding: '0 24px 24px', borderTop: `1px solid rgba(242,238,230,0.05)` }}>
              <ul className="exp-bullets" style={{ margin: '16px 0 20px', padding: '0 0 0 18px', maxWidth: '72ch', listStyle: 'disc' }}>
                {exp.bullets.map((b, j) => (
                  <li key={j} style={{ ...sans, fontSize: '15px', color: '#BDB7AD', lineHeight: 1.7, marginBottom: '8px', fontWeight: 400 }}>{b}</li>
                ))}
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                <span style={{ ...mono, fontSize: '10px', color: T.grey, marginRight: '4px', letterSpacing: '0.1em' }}>STACK —</span>
                {exp.stack.map((s) => (
                  <span key={s} className="stack-tag" style={{ ...mono, fontSize: '11px', color: T.grey, letterSpacing: '0.04em', padding: '3px 8px', border: '1px solid rgba(242,238,230,0.08)' }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Experience({ experiences }: { experiences: ExperienceItem[] }) {
  const { ref, visible } = useReveal(0.1)
  const visibleList = experiences ? experiences.filter((e) => e.visible !== false) : []
  return (
    <section id="experience" className="section-pad" style={{ padding: '80px 28px', maxWidth: '1080px', margin: '0 auto' }}>
      <div ref={ref} style={{ marginBottom: '52px', ...fadeRise(visible, 0, 12, 500) }}>
        <div style={{ ...mono, fontSize: '11px', color: T.brass, letterSpacing: '0.2em', marginBottom: '10px' }}>CHANNELS</div>
        <h2 style={{ ...serif, fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 600, color: T.ivory, margin: 0, letterSpacing: '-0.02em' }}>Experience</h2>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {visibleList.map((exp, i) => <ChannelStrip key={exp.id || i} exp={exp} index={i} total={visibleList.length} />)}
      </div>
    </section>
  )
}

// ── Projects Component ─────────────────────────────────────────────────────
function GooglePlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3.18 23.76c.3.17.65.19.97.07l11.2-6.47-2.5-2.5-9.67 8.9zM.5 1.4A1.5 1.5 0 0 0 0 2.5v19a1.5 1.5 0 0 0 .5 1.1l.06.06 10.64-10.64v-.25L.56 1.34.5 1.4zM20.3 10.37l-2.98-1.72-2.8 2.8 2.8 2.8 3-1.74a1.5 1.5 0 0 0 0-2.14zM4.15.24 15.35 6.7l-2.5 2.5L3.18.24A1.1 1.1 0 0 1 4.15.24z" />
    </svg>
  )
}
function AppStoreIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

function StoreButton({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target={href === '#' ? undefined : '_blank'}
      rel="noreferrer"
      aria-label={href === '#' ? label : `${label} (opens in new tab)`}
      className="store-btn"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '7px',
        ...sans,
        fontSize: '13px',
        fontWeight: 500,
        textDecoration: 'none',
        minHeight: '40px',
        padding: '0 14px',
        border: `1px solid rgba(242,238,230,0.14)`,
        borderRadius: '3px',
      }}
    >
      {icon}
      {label}
      <ArrowUpRight size={14} aria-hidden className="store-btn-arrow" />
    </a>
  )
}

function ProjectCard({ p, index }: { p: ProjectItem; index: number }) {
  const { ref, visible } = useReveal(0.1)
  const rm = prefersReducedMotion()
  return (
    <div
      ref={ref}
      className="project-card"
      style={{
        background: T.panel, padding: '28px',
        border: `1px solid rgba(242,238,230,0.05)`,
        opacity: rm || visible ? 1 : 0,
        display: 'flex', flexDirection: 'column', gap: '14px',
        position: 'relative', overflow: 'hidden',
        clipPath: 'polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)',
        ...(rm ? {} : {
          transform: visible ? 'translateY(0)' : 'translateY(12px)',
          transition: `opacity 480ms ease-out ${index * 70}ms, transform 480ms ease-out ${index * 70}ms, box-shadow 220ms ease-out, border-color 220ms ease-out`,
        }),
      }}
    >
      <div aria-hidden style={{
        position: 'absolute', top: 0, right: 0, width: '22px', height: '22px',
        background: T.brass, opacity: 0.3, clipPath: 'polygon(100% 0, 0 0, 100% 100%)',
      }} />
      {/* Project Logo/Photo Square + Name Heading */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', position: 'relative' }}>
        {p.image ? (
          <img
            src={p.image}
            alt={p.name}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '10px',
              objectFit: 'cover',
              border: `1.5px solid ${T.brass}`,
              boxShadow: `0 4px 14px rgba(212,169,78,0.25)`,
              flexShrink: 0,
            }}
          />
        ) : (
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '10px',
              background: 'rgba(212, 169, 78, 0.1)',
              border: `1px solid ${T.brass}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              ...serif,
              fontSize: '18px',
              fontWeight: 700,
              color: T.brass,
              flexShrink: 0,
            }}
          >
            {p.name ? p.name.charAt(0).toUpperCase() : 'P'}
          </div>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ ...serif, fontSize: '19px', fontWeight: 600, color: T.ivory, margin: '0 0 4px', lineHeight: 1.2, overflowWrap: 'anywhere' }}>{p.name}</h3>
          <div style={{ ...mono, fontSize: '11px', color: T.brass, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{p.sub}</div>
        </div>
      </div>
      <p style={{ ...sans, fontSize: '14px', color: T.grey, lineHeight: 1.65, margin: 0, fontWeight: 400, flex: 1, position: 'relative' }}>{p.desc}</p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', position: 'relative' }}>
        {p.googlePlay && <StoreButton href={p.googlePlay} label="Google Play" icon={<GooglePlayIcon />} />}
        {p.appStore && <StoreButton href={p.appStore} label="App Store" icon={<AppStoreIcon />} />}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', paddingTop: '14px', borderTop: `1px solid rgba(242,238,230,0.06)`, position: 'relative' }}>
        {p.stack.map((s, si) => (
          <span
            key={s}
            className="stack-tag"
            style={{
              ...mono, fontSize: '11px', color: T.grey, letterSpacing: '0.03em',
              padding: '3px 8px', border: `1px solid rgba(242,238,230,0.08)`,
              ...(rm ? {} : {
                opacity: visible ? 1 : 0,
                transition: `opacity 300ms ease-out ${index * 70 + 200 + si * 30}ms, background-color 140ms ease-out, color 140ms ease-out, border-color 140ms ease-out`,
              }),
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

function Projects({ projects }: { projects: ProjectItem[] }) {
  const { ref, visible } = useReveal(0.1)
  const visibleProjects = projects ? projects.filter((p) => p.visible !== false) : []
  return (
    <section id="work" className="section-pad" style={{ padding: '80px 28px', maxWidth: '1080px', margin: '0 auto' }}>
      <div ref={ref} style={{ marginBottom: '52px', ...fadeRise(visible, 0, 12, 500) }}>
        <div style={{ ...mono, fontSize: '11px', color: T.brass, letterSpacing: '0.2em', marginBottom: '10px' }}>SELECTED WORK</div>
        <h2 style={{ ...serif, fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 600, color: T.ivory, margin: 0, letterSpacing: '-0.02em' }}>Featured projects</h2>
      </div>
      <div className="grid-projects" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '18px' }}>
        {visibleProjects.map((p, i) => <ProjectCard key={p.id || i} p={p} index={i} />)}
      </div>
    </section>
  )
}

// ── Skills Component ───────────────────────────────────────────────────────
function SkillCard({ g, index }: { g: SkillGroup; index: number }) {
  const { ref, visible } = useReveal(0.1)
  const rm = prefersReducedMotion()
  return (
    <div
      ref={ref}
      className="skill-card"
      style={{
        background: `${T.panel} radial-gradient(rgba(242,238,230,0.05) 1px, transparent 1px) 0 0/14px 14px`,
        padding: '24px 26px',
        border: `1px solid rgba(242,238,230,0.05)`,
        borderLeft: `2px solid rgba(212,169,78,0.35)`,
        ...(rm ? {} : {
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(10px)',
          transition: `opacity 460ms ease-out ${index * 65}ms, transform 460ms ease-out ${index * 65}ms`,
        }),
      }}
    >
      <div style={{
        ...mono, fontSize: '11px', color: T.brass, letterSpacing: '0.16em',
        marginBottom: '16px', paddingBottom: '12px',
        borderBottom: `1px solid rgba(242,238,230,0.06)`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span>{g.group.toUpperCase()}</span>
        <span aria-hidden style={{ color: T.grey }}>{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div style={{
        display: 'flex', flexWrap: 'wrap', columnGap: '22px', rowGap: '10px',
        ...(rm ? {} : { opacity: visible ? 1 : 0, transition: `opacity 420ms ease-out ${index * 65 + 120}ms` }),
      }}>
        {g.items.map((item) => (
          <span key={item} className="skill-item" style={{ display: 'flex', alignItems: 'center', gap: '9px', padding: '4px 0', color: T.grey }}>
            <span className="skill-jack" aria-hidden style={{
              width: '5px', height: '5px', borderRadius: '50%',
              border: `1px solid rgba(154,149,140,0.5)`, background: 'transparent',
            }} />
            <span style={{ ...sans, fontSize: '14px', fontWeight: 400 }}>{item}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Skills({ skillGroups }: { skillGroups: SkillGroup[] }) {
  const { ref, visible } = useReveal(0.1)
  const visibleGroups = skillGroups ? skillGroups.filter((g) => g.visible !== false) : []
  return (
    <section id="skills" className="section-pad" style={{ padding: '80px 28px', maxWidth: '1080px', margin: '0 auto' }}>
      <div ref={ref} style={{ marginBottom: '52px', ...fadeRise(visible, 0, 12, 500) }}>
        <div style={{ ...mono, fontSize: '11px', color: T.brass, letterSpacing: '0.2em', marginBottom: '10px' }}>CAPABILITIES</div>
        <h2 style={{ ...serif, fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 600, color: T.ivory, margin: 0, letterSpacing: '-0.02em' }}>Skills</h2>
      </div>
      <div className="grid-skills" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))', gap: '16px' }}>
        {visibleGroups.map((g, i) => <SkillCard key={g.id || i} g={g} index={i} />)}
      </div>
    </section>
  )
}

// ── Education + Languages ──────────────────────────────────────────────────
function EducationLanguages({ education, languages }: { education: EducationItem[]; languages: LanguageItem[] }) {
  const { ref, visible } = useReveal(0.1)
  return (
    <section className="section-pad" style={{ padding: '40px 28px 80px', maxWidth: '1080px', margin: '0 auto' }}>
      <div ref={ref} className="grid-edu" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '16px' }}>
        {education && education.map((edu, i) => (
          <div key={edu.id || i} className="edu-card" style={{ background: T.panel, padding: '28px', border: `1px solid rgba(242,238,230,0.05)`, ...fadeRise(visible, i * 70, 10, 480) }}>
            <div style={{ ...mono, fontSize: '11px', color: T.brass, letterSpacing: '0.16em', marginBottom: '16px' }}>EDUCATION</div>
            <div style={{ ...serif, fontSize: '17px', fontWeight: 600, color: T.ivory, marginBottom: '4px' }}>{edu.institution}</div>
            <div style={{ ...sans, fontSize: '15px', color: T.grey, marginBottom: '12px', fontWeight: 400 }}>{edu.degree}</div>
            <div style={{ ...mono, fontSize: '12px', color: T.grey }}>{edu.field}</div>
            <div style={{ ...mono, fontSize: '12px', color: T.grey, marginTop: '4px', fontVariantNumeric: 'tabular-nums' }}>{edu.period}</div>
          </div>
        ))}
        {languages?.length > 0 && (
          <div className="edu-card" style={{ background: T.panel, padding: '28px', border: `1px solid rgba(242,238,230,0.05)`, ...fadeRise(visible, 140, 10, 480) }}>
            <div style={{ ...mono, fontSize: '11px', color: T.brass, letterSpacing: '0.16em', marginBottom: '16px' }}>LANGUAGES</div>
            {languages.map(({ lang, level, id }) => (
              <div key={id || lang} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '14px', paddingBottom: '14px', borderBottom: `1px solid rgba(242,238,230,0.05)` }}>
                <span style={{ ...serif, fontSize: '17px', fontWeight: 600, color: T.ivory }}>{lang}</span>
                <span style={{ ...mono, fontSize: '12px', color: T.grey, letterSpacing: '0.04em' }}>{level}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ── Contact ────────────────────────────────────────────────────────────────
function ContactChannel({ label, value, href, icon, delay, visible }: {
  label: string; value: string; href: string; icon: React.ReactNode; delay: number; visible: boolean
}) {
  const isExternal = href.startsWith('http')
  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="contact-channel"
      style={{
        display: 'flex', alignItems: 'center', gap: '16px',
        padding: '20px 22px', background: 'rgba(0,0,0,0.18)',
        border: `1px solid rgba(242,238,230,0.08)`,
        textDecoration: 'none', flex: '1 1 240px', minWidth: '240px',
        ...fadeRise(visible, delay, 10, 560),
      }}
    >
      <span className="contact-channel-icon" style={{
        width: '38px', height: '38px', flexShrink: 0, borderRadius: '50%',
        border: `1px solid rgba(212,169,78,0.35)`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: T.brass,
      }}>
        {icon}
      </span>
      <span style={{ minWidth: 0 }}>
        <span style={{ ...mono, fontSize: '11px', color: T.grey, letterSpacing: '0.16em', display: 'block', marginBottom: '5px' }}>
          {label}
        </span>
        <span style={{ ...sans, fontSize: '15px', fontWeight: 500, color: T.ivory, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {value}
        </span>
      </span>
      <span aria-hidden className="contact-channel-arrow" style={{ ...mono, color: T.grey, marginLeft: 'auto', flexShrink: 0, display: 'flex' }}>
        <ArrowUpRight size={18} />
      </span>
    </a>
  )
}

function Contact({ hero }: { hero: PortfolioData['hero'] }) {
  const { ref, visible } = useReveal(0.12)
  return (
    <section id="contact" className="section-pad" style={{ background: T.panel, borderTop: `1px solid rgba(242,238,230,0.06)`, borderBottom: `1px solid rgba(242,238,230,0.06)`, padding: '96px 28px', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{
        position: 'absolute', bottom: '-20%', left: '-10%', width: '480px', height: '480px', maxWidth: '80vw',
        borderRadius: '50%', background: `radial-gradient(circle, ${T.brass} 0%, transparent 70%)`,
        opacity: 0.06, pointerEvents: 'none',
      }} />
      <div ref={ref} style={{ maxWidth: '640px', margin: '0 auto', position: 'relative' }}>
        <div style={{ ...mono, fontSize: '11px', color: T.brass, letterSpacing: '0.2em', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', ...fadeRise(visible, 0, 14, 600) }}>
          <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: T.brass, animation: visible ? 'live-pulse 1.8s ease-in-out infinite' : undefined, flexShrink: 0 }} />
          FINAL CHANNEL
        </div>
        <h2 style={{ ...serif, fontSize: 'clamp(34px, 5vw, 60px)', fontWeight: 600, color: T.ivory, margin: '0 0 12px', letterSpacing: '-0.02em', lineHeight: 1.05, ...fadeRise(visible, 60, 16, 650) }}>
          Let's talk
        </h2>
        <div style={{ marginBottom: '40px', ...fadeRise(visible, 120, 12, 580) }}>
          <div style={{ ...sans, fontSize: '16px', color: T.ivory, fontWeight: 500, lineHeight: 1.6 }}>{hero.name}</div>
          <div style={{ ...sans, fontSize: '15px', color: T.grey, fontWeight: 400 }}>{hero.title} — Syria (Remote-ready)</div>
        </div>
        <div className="contact-links" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <ContactChannel
            label="EMAIL"
            value={hero.email}
            href={`mailto:${hero.email}`}
            delay={200}
            visible={visible}
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            }
          />
          <ContactChannel
            label="PHONE"
            value={hero.phone}
            href={`tel:${hero.phone}`}
            delay={260}
            visible={visible}
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.4.55 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .55 3.4 1 1 0 0 1-.25 1z" />
              </svg>
            }
          />
          <ContactChannel
            label="LINKEDIN"
            value="Yazan Alshikh"
            href="https://www.linkedin.com/in/yazan-alshikh-2b7092230/"
            delay={320}
            visible={visible}
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            }
          />
        </div>
      </div>
    </section>
  )
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer({ name }: { name: string }) {
  const { ref, visible } = useReveal(0.3)
  return (
    <footer className="section-pad" style={{ padding: '20px 28px' }}>
      <div ref={ref} style={{ maxWidth: '1080px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', ...fadeOnly(visible, 0, 400) }}>
        <a
          href="#contact"
          className="footer-name"
          style={{ ...mono, fontSize: '12px', color: T.grey, letterSpacing: '0.04em', textDecoration: 'none' }}
        >
          {name}
        </a>
        <a
          href="#/admin"
          className="footer-name"
          style={{ ...mono, fontSize: '12px', color: T.grey, textDecoration: 'none' }}
        >
          Admin
        </a>
        <span style={{ ...mono, fontSize: '12px', color: T.grey, letterSpacing: '0.06em' }}>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}

// ── Root Application ───────────────────────────────────────────────────────
export default function App() {
  const {
    data,
    updateData,
    resetToDefault,
    isLiveSynced,
    isSaving,
    lastSyncTime,
    syncError,
  } = usePortfolioData()

  const [isAdminView, setIsAdminView] = useState<boolean>(
    () => window.location.hash === '#/admin'
  )

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminView(window.location.hash === '#/admin')
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  if (isAdminView) {
    return (
      <AdminDashboard
        data={data}
        onSave={updateData}
        onReset={resetToDefault}
        isLiveSynced={isLiveSynced}
        isSaving={isSaving}
        lastSyncTime={lastSyncTime}
        syncError={syncError}
        onCloseAdmin={() => {
          window.location.hash = '#/'
          setIsAdminView(false)
        }}
      />
    )
  }

  // An empty section (nothing visible) is left out of both the page and the nav.
  const anyVisible = (xs?: { visible?: boolean }[]) => (xs || []).some((x) => x.visible !== false)
  const sections = [
    anyVisible(data.projects) && { key: 'work', nav: 'Work', el: <Projects projects={data.projects} /> },
    anyVisible(data.experiences) && { key: 'experience', nav: 'Experience', el: <Experience experiences={data.experiences} /> },
    anyVisible(data.skillGroups) && { key: 'skills', nav: 'Skills', el: <Skills skillGroups={data.skillGroups} /> },
    (data.education?.length || data.languages?.length) && { key: 'edu', nav: null, el: <EducationLanguages education={data.education} languages={data.languages} /> },
    anyVisible(data.testimonials) && { key: 'recommendations', nav: 'Recommendations', el: <Testimonials items={data.testimonials} /> },
  ].filter(Boolean) as { key: string; nav: string | null; el: React.ReactNode }[]

  return (
    <div style={{ background: T.void, minHeight: '100dvh', overflowX: 'hidden' }}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header hero={data.hero} navItems={sections.filter((s) => s.nav).map((s) => s.nav as string).concat('Contact')} />
      <main id="main" tabIndex={-1} style={{ overflowX: 'hidden', outline: 'none' }}>
        <Hero hero={data.hero} />
        {sections.map((s) => (
          <Fragment key={s.key}>
            <Divider />
            {s.el}
          </Fragment>
        ))}
        <Contact hero={data.hero} />
      </main>
      <Footer name={data.hero.name} />
    </div>
  )
}
