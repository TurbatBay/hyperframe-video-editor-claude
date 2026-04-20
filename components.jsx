// Shared UI components for turbat.dev intro
const { useState, useEffect, useRef, useMemo, useCallback } = React;

// Accent palette choices for Tweaks
const ACCENTS = {
  lime:   { a: 'oklch(0.82 0.18 130)', a2: 'oklch(0.72 0.15 40)' },
  cyan:   { a: 'oklch(0.82 0.14 200)', a2: 'oklch(0.72 0.15 330)' },
  amber:  { a: 'oklch(0.82 0.17 75)',  a2: 'oklch(0.68 0.15 25)' },
  violet: { a: 'oklch(0.78 0.16 300)', a2: 'oklch(0.72 0.15 40)' },
  white:  { a: 'oklch(0.96 0.005 80)', a2: 'oklch(0.7 0.12 25)' },
};

// ---------- TrafficLights (window chrome) ----------
function TrafficLights() {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <span style={{ width: 12, height: 12, borderRadius: '50%', background: 'oklch(0.68 0.18 25)' }} />
      <span style={{ width: 12, height: 12, borderRadius: '50%', background: 'oklch(0.82 0.15 80)' }} />
      <span style={{ width: 12, height: 12, borderRadius: '50%', background: 'oklch(0.78 0.15 140)' }} />
    </div>
  );
}

// ---------- Blink cursor ----------
function Cursor({ solid }) {
  return (
    <span
      style={{
        display: 'inline-block',
        width: '0.55em',
        height: '1em',
        background: 'var(--accent)',
        verticalAlign: '-0.15em',
        marginLeft: 2,
        animation: solid ? 'none' : 'blink 1s steps(2) infinite',
      }}
    />
  );
}

// ---------- Typewriter ----------
function useTypewriter(text, { speed = 16, start = true, onDone } = {}) {
  const [out, setOut] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!start) return;
    setOut('');
    setDone(false);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
        onDone && onDone();
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, start, speed]);
  return { out, done };
}

// ---------- Tag / chip ----------
function Chip({ children, color = 'fg-2', bg = 'bg-3', border }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '3px 9px',
        borderRadius: 3,
        background: `var(--${bg})`,
        color: `var(--${color})`,
        border: border ? `1px solid ${border}` : '1px solid var(--line)',
        fontSize: 11,
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
        fontWeight: 500,
      }}
    >
      {children}
    </span>
  );
}

// ---------- Syntax-highlighted inline ----------
const Kw  = ({ children }) => <span style={{ color: 'var(--purple)' }}>{children}</span>;
const Str = ({ children }) => <span style={{ color: 'var(--accent)' }}>{children}</span>;
const Num = ({ children }) => <span style={{ color: 'var(--accent-2)' }}>{children}</span>;
const Cm  = ({ children }) => <span style={{ color: 'var(--fg-3)', fontStyle: 'italic' }}>{children}</span>;
const Fn  = ({ children }) => <span style={{ color: 'var(--blue)' }}>{children}</span>;
const Key = ({ children }) => <span style={{ color: 'var(--fg)' }}>{children}</span>;

// ---------- A boot-sequence line ----------
function BootLine({ children, active, done }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', opacity: done || active ? 1 : 0.25, transition: 'opacity 0.3s' }}>
      <span style={{
        width: 14, height: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        color: done ? 'var(--accent)' : active ? 'var(--fg-2)' : 'var(--fg-3)', fontSize: 12,
      }}>
        {done ? '✓' : active ? <span className="spin">◐</span> : '·'}
      </span>
      <span style={{ color: done ? 'var(--fg-2)' : 'var(--fg-3)', fontSize: 13 }}>{children}</span>
    </div>
  );
}

// ---------- Stat bar ----------
function Stat({ label, value, sub, accent }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 14px',
      borderLeft: `2px solid ${accent ? 'var(--accent)' : 'var(--line)'}`,
      background: 'var(--bg-2)', minWidth: 120,
    }}>
      <span style={{ fontSize: 10, letterSpacing: '0.1em', color: 'var(--fg-3)', textTransform: 'uppercase' }}>{label}</span>
      <span style={{ fontFamily: 'var(--serif)', fontSize: 26, color: accent ? 'var(--accent)' : 'var(--fg)', lineHeight: 1, fontStyle: 'italic' }}>{value}</span>
      {sub && <span style={{ fontSize: 11, color: 'var(--fg-3)' }}>{sub}</span>}
    </div>
  );
}

// ---------- Animated counter ----------
function useCountUp(target, duration = 1400, start = true) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return val;
}

// ---------- Global style inject for keyframes ----------
function GlobalStyles() {
  return (
    <style>{`
      @keyframes blink { 0%, 49% { opacity: 1 } 50%, 100% { opacity: 0 } }
      @keyframes spin { to { transform: rotate(360deg) } }
      @keyframes shimmer { 0% { background-position: -200% 0 } 100% { background-position: 200% 0 } }
      @keyframes fadeUp { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: translateY(0) } }
      @keyframes pulseDot { 0%, 100% { opacity: 1 } 50% { opacity: 0.4 } }
      @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
      @keyframes confettiFall { to { transform: translate3d(var(--dx), 110vh, 0) rotate(var(--dr)); opacity: 0 } }
      @keyframes sweep { 0% { transform: translateX(-100%) } 100% { transform: translateX(100%) } }
      @keyframes glow { 0%, 100% { box-shadow: 0 0 0 0 oklch(0.82 0.18 130 / 0.0) } 50% { box-shadow: 0 0 24px 4px oklch(0.82 0.18 130 / 0.3) } }
      .spin { display: inline-block; animation: spin 1.1s linear infinite; }
      .fade-up { animation: fadeUp 0.4s both; }
      .pulse-dot { animation: pulseDot 1.4s ease-in-out infinite; }
    `}</style>
  );
}

Object.assign(window, {
  ACCENTS, TrafficLights, Cursor, useTypewriter, Chip,
  Kw, Str, Num, Cm, Fn, Key, BootLine, Stat, useCountUp, GlobalStyles,
});
