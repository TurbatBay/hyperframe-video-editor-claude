// Main app: boot → IDE → tabs → celebration bar → tweaks
const { useState: useS, useEffect: useE, useRef: useR, useMemo: useM } = React;

// -------- BOOT SEQUENCE --------
function BootSequence({ onDone, tweaks }) {
  const steps = [
    'mounting /dev/turbat ...',
    'loading identity.json ...',
    'decrypting trades.log ...',
    'syncing github + x + on-chain ...',
    'compiling personality …',
    'establishing secure channel with team …',
    'ready.',
  ];
  const [idx, setIdx] = useS(0);
  useE(() => {
    if (idx >= steps.length) {
      const t = setTimeout(onDone, 350);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setIdx((i) => i + 1), 260 + Math.random() * 180);
    return () => clearTimeout(t);
  }, [idx]);

  return (
    <div style={{
      width: '100%', maxWidth: 560, margin: '10vh auto 0', padding: 24,
      fontFamily: 'var(--mono)', fontSize: 13,
    }}>
      <div style={{ color: 'var(--fg-3)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>
        turbat.dev · boot v1.0
      </div>
      <div style={{ color: 'var(--fg)', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 34, lineHeight: 1.1, marginBottom: 20 }}>
        hi, i'm <span style={{ color: 'var(--accent)' }}>{tweaks.name}</span>.
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {steps.map((s, i) => (
          <BootLine key={i} active={i === idx} done={i < idx}>
            {s}
          </BootLine>
        ))}
      </div>
      <div style={{ marginTop: 18, color: 'var(--fg-3)', fontSize: 11 }}>
        press <kbd style={{ padding: '1px 6px', border: '1px solid var(--line)', borderRadius: 3, fontFamily: 'var(--mono)' }}>esc</kbd> to skip
      </div>
    </div>
  );
}

// -------- Celebrate / sudo hire --------
function Confetti({ fire }) {
  if (!fire) return null;
  const bits = Array.from({ length: 60 }, (_, i) => {
    const colors = ['var(--accent)', 'var(--accent-2)', 'var(--blue)', 'var(--purple)', 'var(--fg)'];
    const dx = `${(Math.random() - 0.5) * 80}vw`;
    const dr = `${(Math.random() - 0.5) * 720}deg`;
    const delay = Math.random() * 200;
    const size = 6 + Math.random() * 8;
    return (
      <span key={i} style={{
        position: 'fixed',
        top: -20,
        left: `${50 + (Math.random() - 0.5) * 20}%`,
        width: size, height: size * 0.4, background: colors[i % colors.length],
        '--dx': dx, '--dr': dr,
        animation: `confettiFall ${1.8 + Math.random()}s ${delay}ms cubic-bezier(.2,.5,.6,1) forwards`,
        zIndex: 100, borderRadius: 1,
      }} />
    );
  });
  return <>{bits}</>;
}

// -------- Ticker bar --------
function Ticker({ tweaks }) {
  const items = [
    { k: 'CAP', v: `$${tweaks.startingCapital} → $${(tweaks.currentProfits).toLocaleString()}`, hot: true },
    { k: 'MULT', v: `${Math.round(tweaks.currentProfits / tweaks.startingCapital)}×` },
    { k: 'ROLE', v: `fullstack @ ${tweaks.company}`, hot: true },
    { k: 'FOLLOWERS', v: `${tweaks.currentFollowers.toLocaleString()} → ${tweaks.followerGoal.toLocaleString()}` },
    { k: 'BUILDING', v: 'AutoFarmr · monitoring bots · AI agents' },
    { k: 'LEARNING', v: 'scaling / backend patterns / english C1' },
    { k: 'TZ', v: 'Asia/Ulaanbaatar (UTC+8)' },
    { k: 'STATUS', v: 'open for pairing', hot: true },
  ];
  const row = (
    <div style={{ display: 'inline-flex', gap: 36, padding: '0 18px', alignItems: 'center' }}>
      {items.map((it, i) => (
        <span key={i} style={{ display: 'inline-flex', gap: 8, alignItems: 'center', fontSize: 12 }}>
          <span style={{
            fontSize: 10, letterSpacing: '0.1em', color: it.hot ? 'var(--accent)' : 'var(--fg-3)',
            padding: '2px 6px', border: `1px solid ${it.hot ? 'var(--accent)' : 'var(--line)'}`, borderRadius: 2,
          }}>{it.k}</span>
          <span style={{ color: 'var(--fg-2)' }}>{it.v}</span>
          <span style={{ color: 'var(--fg-3)' }}>·</span>
        </span>
      ))}
    </div>
  );
  return (
    <div style={{
      overflow: 'hidden', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)',
      background: 'var(--bg-2)', padding: '10px 0', whiteSpace: 'nowrap',
    }}>
      <div style={{ display: 'inline-flex', animation: 'marquee 42s linear infinite' }}>
        {row}{row}
      </div>
    </div>
  );
}

// -------- Terminal Command (sudo hire) --------
function SudoHireBar({ tweaks, onCelebrate }) {
  const [cmd, setCmd] = useS('');
  const [out, setOut] = useS([]);
  const [busy, setBusy] = useS(false);
  const inputRef = useR();

  const run = () => {
    const c = cmd.trim();
    if (!c) return;
    setCmd('');
    const next = [...out, { kind: 'in', text: c }];

    if (c === 'help' || c === '?') {
      setOut([...next, { kind: 'out', text: 'commands: whoami · skills · hire · contact · fortune · clear' }]);
    } else if (c === 'clear') {
      setOut([]);
    } else if (c === 'whoami') {
      setOut([...next, { kind: 'out', text: `${tweaks.name} — 24 — ulaanbaatar — fullstack, trader, builder.` }]);
    } else if (c === 'skills') {
      setOut([...next, { kind: 'out', text: 'react · node · mongo · automation · ai agents · ethers · ship-fast' }]);
    } else if (c === 'contact') {
      setOut([...next, { kind: 'out', text: 'x: @turbat · dm first. i read them.' }]);
    } else if (c === 'fortune') {
      const fs = [
        'the market rewards patience; the ship rewards pace.',
        'leverage is just a lever you noticed others missed.',
        'systems compound. opinions don\'t.',
        'do it messy on monday; do it right by friday.',
      ];
      setOut([...next, { kind: 'out', text: fs[Math.floor(Math.random() * fs.length)] }]);
    } else if (c.startsWith('sudo hire') || c === 'hire') {
      setBusy(true);
      setOut([...next, { kind: 'out', text: `spawning onboarding for role=fullstack company=${tweaks.company} …` }]);
      setTimeout(() => {
        setOut((o) => [...o, { kind: 'ok', text: `✓ offer accepted. ${tweaks.name} joined ${tweaks.company} as ${tweaks.role}.` }]);
        onCelebrate();
        setBusy(false);
      }, 900);
    } else {
      setOut([...next, { kind: 'err', text: `zsh: command not found: ${c} — try 'help'` }]);
    }
  };

  useE(() => {
    inputRef.current && inputRef.current.focus();
  }, []);

  return (
    <div style={{
      background: 'var(--bg)', border: '1px solid var(--line)',
      marginTop: 18,
    }}>
      <div style={{ padding: '8px 14px', background: 'var(--bg-2)', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--fg-3)', textTransform: 'uppercase' }}>
          terminal — zsh
        </span>
        <span style={{ fontSize: 11, color: 'var(--fg-3)' }}>
          try: <span style={{ color: 'var(--accent)' }}>sudo hire</span>
        </span>
      </div>
      <div style={{ padding: '14px 18px', fontSize: 13, lineHeight: 1.7, minHeight: 120, maxHeight: 240, overflowY: 'auto' }}>
        <div style={{ color: 'var(--fg-3)' }}>
          <Cm>// try commands. 'help' for list.</Cm>
        </div>
        {out.map((l, i) => {
          if (l.kind === 'in') {
            return <div key={i}><span style={{ color: 'var(--accent)' }}>turbat@home</span> <span style={{ color: 'var(--fg-3)' }}>~ %</span> {l.text}</div>;
          }
          if (l.kind === 'err') return <div key={i} style={{ color: 'var(--danger)' }}>{l.text}</div>;
          if (l.kind === 'ok') return <div key={i} style={{ color: 'var(--accent)' }}>{l.text}</div>;
          return <div key={i} style={{ color: 'var(--fg-2)' }}>{l.text}</div>;
        })}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
          <span style={{ color: 'var(--accent)' }}>turbat@home</span>
          <span style={{ color: 'var(--fg-3)' }}>~ %</span>
          <input
            ref={inputRef}
            value={cmd}
            onChange={(e) => setCmd(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && run()}
            disabled={busy}
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--fg)', fontFamily: 'var(--mono)', fontSize: 13,
            }}
            placeholder={busy ? '…' : ''}
          />
          <Cursor />
        </div>
      </div>
    </div>
  );
}

// -------- Tweaks panel --------
function TweaksPanel({ open, tweaks, setTweaks }) {
  if (!open) return null;
  const set = (patch) => {
    const next = { ...tweaks, ...patch };
    setTweaks(next);
    window.parent && window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
  };
  return (
    <div style={{
      position: 'fixed', bottom: 20, right: 20, width: 300, zIndex: 50,
      background: 'var(--bg-2)', border: '1px solid var(--line)', fontFamily: 'var(--mono)',
      boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
    }}>
      <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--fg-3)', textTransform: 'uppercase' }}>Tweaks</span>
        <span style={{ fontSize: 10, color: 'var(--fg-3)' }}>live · persisted</span>
      </div>
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12, fontSize: 12 }}>
        <Labeled label="name">
          <Input value={tweaks.name} onChange={(v) => set({ name: v })} />
        </Labeled>
        <Labeled label="role">
          <Input value={tweaks.role} onChange={(v) => set({ role: v })} />
        </Labeled>
        <Labeled label="company">
          <Input value={tweaks.company} onChange={(v) => set({ company: v })} />
        </Labeled>
        <Labeled label="accent">
          <div style={{ display: 'flex', gap: 6 }}>
            {Object.keys(ACCENTS).map((k) => (
              <button key={k}
                onClick={() => set({ accent: k })}
                title={k}
                style={{
                  width: 22, height: 22, borderRadius: '50%', cursor: 'pointer',
                  border: tweaks.accent === k ? '2px solid var(--fg)' : '1px solid var(--line)',
                  background: ACCENTS[k].a, padding: 0,
                }}
              />
            ))}
          </div>
        </Labeled>
        <Labeled label={`current profits · $${tweaks.currentProfits.toLocaleString()}`}>
          <input type="range" min="1000" max="300000" step="500" value={tweaks.currentProfits}
            onChange={(e) => set({ currentProfits: +e.target.value })}
            style={{ width: '100%', accentColor: 'var(--accent)' }} />
        </Labeled>
        <Labeled label={`followers · ${tweaks.currentFollowers.toLocaleString()}`}>
          <input type="range" min="0" max={tweaks.followerGoal} step="50" value={tweaks.currentFollowers}
            onChange={(e) => set({ currentFollowers: +e.target.value })}
            style={{ width: '100%', accentColor: 'var(--accent)' }} />
        </Labeled>
      </div>
    </div>
  );
}
function Labeled({ label, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{ fontSize: 10, letterSpacing: '0.1em', color: 'var(--fg-3)', textTransform: 'uppercase' }}>{label}</span>
      {children}
    </label>
  );
}
function Input({ value, onChange }) {
  return (
    <input value={value} onChange={(e) => onChange(e.target.value)} style={{
      background: 'var(--bg-3)', border: '1px solid var(--line)', color: 'var(--fg)',
      padding: '6px 10px', fontFamily: 'var(--mono)', fontSize: 12, outline: 'none',
    }} />
  );
}

// -------- IDE SHELL --------
const TABS = [
  { id: 'whoami',     label: 'whoami.ts',      icon: 'ts'   },
  { id: 'stack',      label: 'stack.json',     icon: 'json' },
  { id: 'trades',     label: 'trades.log',     icon: 'log'  },
  { id: 'goals',      label: 'goals.md',       icon: 'md'   },
  { id: 'weaknesses', label: 'weaknesses.sh',  icon: 'sh'   },
  { id: 'ask',        label: 'ask.ai',         icon: 'ai'   },
];
const ICON_COLORS = { ts: 'var(--blue)', json: 'var(--accent-2)', log: 'var(--purple)', md: 'var(--fg-2)', sh: 'var(--accent)', ai: 'oklch(0.72 0.15 330)' };

function IDE({ tweaks }) {
  const [active, setActive] = useS(() => localStorage.getItem('turbat.tab') || 'whoami');
  const [celebrate, setCelebrate] = useS(false);

  useE(() => { localStorage.setItem('turbat.tab', active); }, [active]);

  useE(() => {
    if (!celebrate) return;
    const t = setTimeout(() => setCelebrate(false), 3200);
    return () => clearTimeout(t);
  }, [celebrate]);

  const Tab = ({ t }) => (
    <button
      onClick={() => setActive(t.id)}
      style={{
        background: active === t.id ? 'var(--bg)' : 'transparent',
        border: 'none',
        borderRight: '1px solid var(--line)',
        borderTop: active === t.id ? '2px solid var(--accent)' : '2px solid transparent',
        color: active === t.id ? 'var(--fg)' : 'var(--fg-3)',
        padding: '10px 16px',
        fontFamily: 'var(--mono)',
        fontSize: 12,
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        position: 'relative',
        letterSpacing: '0.01em',
      }}
    >
      <span style={{
        width: 14, height: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: ICON_COLORS[t.icon], color: '#0a0a0a',
        fontSize: 9, fontWeight: 700, borderRadius: 2, letterSpacing: '-0.02em',
      }}>{t.icon}</span>
      {t.label}
    </button>
  );

  const ActiveTab = {
    whoami: WhoamiTab, stack: StackTab, trades: TradesTab,
    goals: GoalsTab, weaknesses: WeaknessesTab, ask: AskTab,
  }[active];

  return (
    <div style={{
      width: '100%', maxWidth: 1160, margin: '0 auto',
      background: 'var(--bg)', border: '1px solid var(--line)',
      borderRadius: 8, overflow: 'hidden',
      boxShadow: '0 40px 120px oklch(0.1 0 0 / 0.6), 0 0 0 1px oklch(0.25 0.01 60 / 0.5)',
    }}>
      {/* window chrome */}
      <div style={{
        padding: '10px 14px', borderBottom: '1px solid var(--line)',
        display: 'grid', gridTemplateColumns: '120px 1fr 120px', alignItems: 'center',
        background: 'oklch(0.19 0.011 60)',
      }}>
        <TrafficLights />
        <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.08em' }}>
          <span style={{ color: 'var(--fg-2)' }}>~/</span>turbat.dev<span style={{ color: 'var(--fg-3)' }}> — {TABS.find(t => t.id === active).label}</span>
        </div>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end', alignItems: 'center' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} className="pulse-dot" />
          <span style={{ fontSize: 10, color: 'var(--fg-3)', letterSpacing: '0.06em' }}>LIVE</span>
        </div>
      </div>

      {/* sidebar + content */}
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: 560 }}>
        {/* sidebar */}
        <aside style={{
          background: 'oklch(0.185 0.011 60)', borderRight: '1px solid var(--line)',
          padding: '14px 0', fontSize: 12,
        }}>
          <div style={{ padding: '0 16px 10px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid var(--line)' }}>
            <div style={{
              width: 38, height: 38, borderRadius: 4,
              background: `linear-gradient(135deg, var(--accent), var(--accent-2))`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 22, color: '#0a0a0a', fontWeight: 500,
            }}>
              {tweaks.name[0]}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: 'var(--fg)', fontSize: 13 }}>{tweaks.name}</span>
              <span style={{ color: 'var(--fg-3)', fontSize: 11 }}>{tweaks.role.toLowerCase()}</span>
            </div>
          </div>
          <div style={{ padding: '14px 16px 6px', color: 'var(--fg-3)', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Files
          </div>
          {TABS.map((t) => (
            <button key={t.id}
              onClick={() => setActive(t.id)}
              style={{
                width: '100%', textAlign: 'left', padding: '6px 16px',
                background: active === t.id ? 'oklch(0.24 0.013 60)' : 'transparent',
                border: 'none', borderLeft: `2px solid ${active === t.id ? 'var(--accent)' : 'transparent'}`,
                color: active === t.id ? 'var(--fg)' : 'var(--fg-2)',
                fontFamily: 'var(--mono)', fontSize: 12, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 8,
              }}
            >
              <span style={{ width: 12, height: 12, background: ICON_COLORS[t.icon], fontSize: 8, fontWeight: 700, color: '#0a0a0a', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2 }}>
                {t.icon}
              </span>
              {t.label}
            </button>
          ))}

          <div style={{ padding: '22px 16px 6px', color: 'var(--fg-3)', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Active
          </div>
          <div style={{ padding: '0 16px', fontSize: 11, color: 'var(--fg-2)', lineHeight: 1.7 }}>
            <div>· joining <span style={{ color: 'var(--accent)' }}>{tweaks.company}</span></div>
            <div>· airdrop farm bot</div>
            <div>· AutoFarmr v0.3</div>
          </div>
        </aside>

        {/* content */}
        <main style={{ background: 'var(--bg)', overflow: 'auto', maxHeight: 'calc(100vh - 260px)', minHeight: 560 }}>
          <ActiveTab tweaks={tweaks} />
        </main>
      </div>

      {/* status bar */}
      <div style={{
        padding: '6px 14px', background: 'oklch(0.19 0.011 60)', borderTop: '1px solid var(--line)',
        display: 'flex', gap: 16, fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.02em', alignItems: 'center',
      }}>
        <span style={{ color: 'var(--accent)' }}>● main</span>
        <span>24 commits ahead</span>
        <span>utf-8</span>
        <span>LF</span>
        <span style={{ marginLeft: 'auto' }}>ln 1, col 1</span>
        <span>·</span>
        <span>{tweaks.name}@{tweaks.company}</span>
      </div>

      <SudoHireBar tweaks={tweaks} onCelebrate={() => setCelebrate(true)} />

      <Confetti fire={celebrate} />
    </div>
  );
}

// -------- ROOT APP --------
function App() {
  const [booted, setBooted] = useS(() => localStorage.getItem('turbat.booted') === '1');
  const [tweaks, setTweaks] = useS(window.__TWEAKS__);
  const [tweaksOpen, setTweaksOpen] = useS(false);

  // apply accent to CSS vars live
  useE(() => {
    const a = ACCENTS[tweaks.accent] || ACCENTS.lime;
    document.documentElement.style.setProperty('--accent', a.a);
    document.documentElement.style.setProperty('--accent-2', a.a2);
  }, [tweaks.accent]);

  // skip boot on esc
  useE(() => {
    const onKey = (e) => {
      if (!booted && e.key === 'Escape') {
        setBooted(true); localStorage.setItem('turbat.booted', '1');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [booted]);

  // Tweaks protocol
  useE(() => {
    const handler = (e) => {
      if (!e.data || typeof e.data !== 'object') return;
      if (e.data.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', handler);
    window.parent && window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  if (!booted) {
    return (
      <>
        <GlobalStyles />
        <BootSequence tweaks={tweaks} onDone={() => { setBooted(true); localStorage.setItem('turbat.booted', '1'); }} />
      </>
    );
  }

  return (
    <>
      <GlobalStyles />

      {/* Hero strip above the IDE */}
      <div style={{
        width: '100%', maxWidth: 1160, margin: '0 auto 16px', padding: '10px 4px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap',
      }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--fg-3)', textTransform: 'uppercase', marginBottom: 4 }}>
            README · introducing {tweaks.name.toLowerCase()}
          </div>
          <h1 style={{
            margin: 0, color: 'var(--fg)', fontFamily: 'var(--serif)', fontWeight: 400,
            fontSize: 'clamp(36px, 5vw, 56px)', lineHeight: 1.05, letterSpacing: '-0.01em',
          }}>
            hey team — <span style={{ fontStyle: 'italic' }}>I'm <span style={{ color: 'var(--accent)' }}>{tweaks.name}</span>.</span>
          </h1>
          <p style={{ color: 'var(--fg-2)', fontSize: 14, margin: '10px 0 0', maxWidth: 640, lineHeight: 1.6 }}>
            Fullstack dev, self-taught through shipping. I turned <span style={{ color: 'var(--accent)' }}>$80 into ${(tweaks.currentProfits/1000).toFixed(1)}k</span> in crypto,
            built bots for the things I didn't want to repeat, and now I'm joining {tweaks.company} to turn that energy into production code.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Chip border="var(--accent)" color="fg" bg="bg-2">
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} className="pulse-dot" />
            status: onboarding
          </Chip>
          <Chip>Ulaanbaatar · UTC+8</Chip>
          <Chip>24</Chip>
        </div>
      </div>

      <Ticker tweaks={tweaks} />

      <div style={{ height: 20 }} />

      <IDE tweaks={tweaks} />

      <div style={{ maxWidth: 1160, margin: '20px auto 40px', color: 'var(--fg-3)', fontSize: 11, letterSpacing: '0.06em', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <span>— end of file. try the terminal. try <span style={{ color: 'var(--accent)' }}>sudo hire</span>.</span>
        <span>
          <button
            onClick={() => { localStorage.removeItem('turbat.booted'); location.reload(); }}
            style={{ background: 'none', border: 'none', color: 'var(--fg-3)', cursor: 'pointer', fontFamily: 'var(--mono)', fontSize: 11, textDecoration: 'underline', textUnderlineOffset: 3 }}
          >
            replay intro
          </button>
        </span>
      </div>

      <TweaksPanel open={tweaksOpen} tweaks={tweaks} setTweaks={setTweaks} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
