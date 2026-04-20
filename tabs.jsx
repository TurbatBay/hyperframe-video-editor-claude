// Content of each editor tab
const { useState: useStateT, useEffect: useEffectT, useMemo: useMemoT } = React;

// ============ whoami.ts ============
function WhoamiTab({ tweaks }) {
  return (
    <div className="fade-up" style={{ padding: '28px 34px', fontSize: 14, lineHeight: 1.75 }}>
      <div style={{ color: 'var(--fg-3)' }}><Cm>// a self-introduction, typed not generated</Cm></div>
      <div style={{ marginTop: 2 }}>
        <Kw>export const</Kw> <Fn>me</Fn> <Key>=</Key> <Key>{'{'}</Key>
      </div>
      <div style={{ paddingLeft: 28 }}>
        <div><Key>name:</Key> <Str>'{tweaks.name}'</Str>,</div>
        <div><Key>age:</Key> <Num>24</Num>,</div>
        <div><Key>from:</Key> <Str>'Mongolia 🇲🇳'</Str>,</div>
        <div><Key>status:</Key> <Str>'software engineering student + builder'</Str>,</div>
        <div><Key>now:</Key> <Str>'starting as {tweaks.role} @ {tweaks.company}'</Str>,</div>
        <div style={{ marginTop: 8 }}><Cm>// operating principles</Cm></div>
        <div><Key>principles:</Key> <Key>[</Key></div>
        <div style={{ paddingLeft: 24 }}>
          <div><Str>'leverage &gt; brute force'</Str>,</div>
          <div><Str>'systems &gt; one-time wins'</Str>,</div>
          <div><Str>'execution &gt; perfection'</Str>,</div>
          <div><Str>'shipping &gt; studying'</Str>,</div>
        </div>
        <div><Key>]</Key>,</div>
        <div style={{ marginTop: 8 }}><Cm>// in-flight</Cm></div>
        <div><Key>building:</Key> <Key>[</Key><Str>'AutoFarmr'</Str>, <Str>'tracking bots'</Str>, <Str>'AI agents'</Str><Key>]</Key>,</div>
        <div><Key>trading:</Key> <Key>[</Key><Str>'memecoins'</Str>, <Str>'airdrops'</Str>, <Str>'NFTs'</Str>, <Str>'web3 gaming'</Str><Key>]</Key>,</div>
      </div>
      <div><Key>{'}'}</Key>;</div>

      <div style={{ marginTop: 28, borderTop: '1px dashed var(--line)', paddingTop: 22 }}>
        <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 30, lineHeight: 1.25, color: 'var(--fg)', maxWidth: 620 }}>
          I don't just consume —<br />
          I <span style={{ color: 'var(--accent)' }}>build</span>, I <span style={{ color: 'var(--accent)' }}>test</span>, and I figure out the rest as I go.
        </div>
      </div>
    </div>
  );
}

// ============ stack.json ============
function StackTab({ tweaks }) {
  const stack = [
    { group: 'languages', items: ['JavaScript', 'TypeScript', 'Python', 'Solidity (learning)'] },
    { group: 'frontend',  items: ['React', 'Next.js', 'Tailwind'] },
    { group: 'backend',   items: ['Node.js', 'Express', 'MongoDB', 'REST / GraphQL'] },
    { group: 'automation',items: ['Node scripts', 'Puppeteer', 'Apify', 'cron / systemd'] },
    { group: 'ai',        items: ['OpenAI', 'Claude', 'agent orchestration', 'prompt eng.'] },
    { group: 'web3',      items: ['ethers.js', 'wagmi', 'on-chain data', 'airdrop tooling'] },
  ];
  return (
    <div className="fade-up" style={{ padding: '28px 34px', fontSize: 14, lineHeight: 1.8 }}>
      <div style={{ color: 'var(--fg-3)' }}><Cm>// stack.json — what I reach for first</Cm></div>
      <div><Key>{'{'}</Key></div>
      {stack.map((s, i) => (
        <div key={s.group} style={{ paddingLeft: 28 }}>
          <div style={{ marginTop: 6 }}>
            <Str>"{s.group}"</Str><Key>: [</Key>
          </div>
          <div style={{ paddingLeft: 24, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {s.items.map((it, j) => (
              <span key={it} style={{
                padding: '3px 9px', background: 'var(--bg-3)', border: '1px solid var(--line)',
                borderRadius: 3, fontSize: 12, color: 'var(--fg)',
              }}>
                {it}
              </span>
            ))}
          </div>
          <div><Key>]{i < stack.length - 1 ? ',' : ''}</Key></div>
        </div>
      ))}
      <div><Key>{'}'}</Key></div>

      <div style={{ marginTop: 22, padding: 16, background: 'var(--bg-2)', borderLeft: '2px solid var(--accent)' }}>
        <div style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--fg-3)', textTransform: 'uppercase', marginBottom: 6 }}>
          Note to teammate reading this
        </div>
        <div style={{ color: 'var(--fg-2)', fontSize: 13, lineHeight: 1.65 }}>
          If it's not on the list yet, it means I haven't needed it <em>yet</em>. Give me a doc and a Monday — I'll be shipping by Wednesday.
        </div>
      </div>
    </div>
  );
}

// ============ trades.log ============
function TradesTab({ tweaks }) {
  const logs = [
    { t: '2023-03', msg: 'opened first wallet. $80 in.',               kind: 'info'  },
    { t: '2023-06', msg: 'first memecoin 12x. lesson: exits matter.',   kind: 'win'   },
    { t: '2023-09', msg: 'airdrop farming → framework, not lottery.',   kind: 'sys'   },
    { t: '2023-11', msg: 'rugged. -70% on one position.',               kind: 'loss'  },
    { t: '2024-01', msg: 'wrote first monitoring bot. slept better.',   kind: 'build' },
    { t: '2024-04', msg: 'NFT flip cycle. +$4k.',                       kind: 'win'   },
    { t: '2024-08', msg: 'web3 game beta → early access arb.',          kind: 'win'   },
    { t: '2025-01', msg: 'shipped AutoFarmr v0. automates 6 airdrops.', kind: 'build' },
    { t: '2025-06', msg: 'portfolio crosses $30k. reinvest > withdraw.',kind: 'sys'   },
    { t: '2026-04', msg: 'signed offer. pivoting compute → company.',   kind: 'info'  },
  ];
  const colorFor = (k) => ({
    win:   'var(--accent)',
    loss:  'var(--danger)',
    build: 'var(--blue)',
    sys:   'var(--purple)',
    info:  'var(--fg-2)',
  }[k]);
  const tagFor = (k) => ({ win:'WIN', loss:'LOSS', build:'BUILD', sys:'SYSTEM', info:'INFO' }[k]);

  return (
    <div className="fade-up" style={{ padding: '28px 34px', fontSize: 13, lineHeight: 1.7 }}>
      <div style={{ color: 'var(--fg-3)', marginBottom: 14 }}><Cm>// tail -n 10 trades.log</Cm></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {logs.map((l, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '90px 70px 1fr', gap: 12, alignItems: 'baseline', padding: '4px 0', borderBottom: '1px solid oklch(0.22 0.012 60)' }}>
            <span style={{ color: 'var(--fg-3)' }}>{l.t}</span>
            <span style={{ color: colorFor(l.kind), fontWeight: 600, fontSize: 11, letterSpacing: '0.08em' }}>[{tagFor(l.kind)}]</span>
            <span style={{ color: 'var(--fg)' }}>{l.msg}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'var(--line)', border: '1px solid var(--line)' }}>
        <Stat label="starting cap." value={`$${tweaks.startingCapital}`} sub="march 2023" />
        <Stat label="current" value={`$${(tweaks.currentProfits).toLocaleString()}`} sub="unrealized + realized" accent />
        <Stat label="mult." value={`${Math.round(tweaks.currentProfits / tweaks.startingCapital)}×`} sub="on starting capital" />
        <Stat label="goal" value={`$${(tweaks.profitGoal/1000)}k`} sub="next target" />
      </div>
    </div>
  );
}

// ============ goals.md ============
function GoalsTab({ tweaks }) {
  const goals = [
    { label: 'Reach $300K in crypto profits',  pct: Math.round(tweaks.currentProfits / tweaks.profitGoal * 100), now: `$${(tweaks.currentProfits/1000).toFixed(1)}k`, end: `$${tweaks.profitGoal/1000}k` },
    { label: 'Ship AI-powered income tools',   pct: 35, now: '2 alpha', end: '5 in prod' },
    { label: 'Grow a personal brand on X',     pct: Math.round(tweaks.currentFollowers / tweaks.followerGoal * 100), now: `${tweaks.currentFollowers.toLocaleString()}`, end: `${tweaks.followerGoal.toLocaleString()}` },
    { label: 'Speak English without buffering',pct: 60, now: 'B2', end: 'C1' },
    { label: 'Family: apartment for parents',  pct: 22, now: 'saving', end: 'keys' },
    { label: 'Travel — 3 new countries / yr',  pct: 40, now: '1 booked', end: '3' },
  ];
  return (
    <div className="fade-up" style={{ padding: '28px 34px', fontSize: 14, lineHeight: 1.6 }}>
      <div style={{ color: 'var(--fg-3)' }}><Cm># goals.md</Cm></div>
      <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 28, color: 'var(--fg)', margin: '6px 0 22px', lineHeight: 1.2 }}>
        What <span style={{ color: 'var(--accent)' }}>freedom</span> looks like, specifically.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {goals.map((g) => (
          <div key={g.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
              <span style={{ color: 'var(--fg)', fontSize: 13 }}>— {g.label}</span>
              <span style={{ color: 'var(--fg-3)', fontSize: 11 }}>
                <span style={{ color: 'var(--accent)' }}>{g.now}</span> → {g.end}
              </span>
            </div>
            <div style={{ height: 6, background: 'var(--bg-3)', borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
              <div style={{
                width: `${Math.min(100, g.pct)}%`, height: '100%', background: 'var(--accent)',
                boxShadow: '0 0 12px oklch(0.82 0.18 130 / 0.5)',
                transition: 'width 1.2s cubic-bezier(.2,.8,.2,1)',
              }} />
              <div style={{
                position: 'absolute', inset: 0, width: '30%',
                background: 'linear-gradient(90deg, transparent, oklch(0.95 0.01 80 / 0.08), transparent)',
                animation: 'sweep 2.6s ease-in-out infinite',
              }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 26, borderTop: '1px dashed var(--line)', paddingTop: 18, fontSize: 13, color: 'var(--fg-2)', lineHeight: 1.7 }}>
        <div style={{ color: 'var(--fg-3)', marginBottom: 6 }}><Cm>## bigger vision</Cm></div>
        Freedom — financial &amp; mental. A calmer apartment for my parents. More stamps in a passport that used to be empty. And something in tech/AI that outlives the trade that paid for it.
      </div>
    </div>
  );
}

// ============ weaknesses.sh ============
function WeaknessesTab({ tweaks }) {
  const rows = [
    { weak: 'spoken English buffers under pressure', comp: 'daily reps + recording myself' },
    { weak: 'sales / marketing — limited reps',       comp: 'shipping in public on X' },
    { weak: 'jumps into projects without full plan',  comp: 'iteration speed > blueprints' },
  ];
  return (
    <div className="fade-up" style={{ padding: '28px 34px', fontSize: 13, lineHeight: 1.7 }}>
      <div style={{ color: 'var(--fg-3)' }}><Cm>#!/bin/bash — weaknesses.sh (honest audit)</Cm></div>
      <div style={{ marginTop: 4, color: 'var(--fg-2)' }}>
        <span style={{ color: 'var(--accent)' }}>$</span> cat ./self-awareness.txt
      </div>

      <div style={{ marginTop: 18, border: '1px solid var(--line)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--bg-3)', padding: '8px 14px', fontSize: 11, letterSpacing: '0.08em', color: 'var(--fg-3)', textTransform: 'uppercase' }}>
          <span>known gap</span><span>compensating behavior</span>
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', padding: '12px 14px', borderTop: '1px solid var(--line)', gap: 16 }}>
            <span style={{ color: 'var(--fg)' }}>{r.weak}</span>
            <span style={{ color: 'var(--fg-2)' }}>→ {r.comp}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, padding: 14, background: 'var(--bg-2)', borderLeft: '2px solid var(--accent-2)', color: 'var(--fg-2)', fontSize: 13 }}>
        <Cm># personality snapshot</Cm><br />
        curious but practical · ambitious but grounded · independent · slightly experimental · growth &gt; comfort
      </div>

      <div style={{ marginTop: 14, color: 'var(--fg-3)' }}>
        <span style={{ color: 'var(--accent)' }}>$</span> echo "tell me what you need and I'll figure it out loudly."
      </div>
    </div>
  );
}

// ============ ask.ai (claude-powered) ============
function AskTab({ tweaks }) {
  const [q, setQ] = React.useState('');
  const [a, setA] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [asked, setAsked] = React.useState(false);

  const suggestions = [
    'why should we pair you on a gnarly bug?',
    'what will you ship in your first 30 days?',
    'how do you learn a codebase fast?',
    'favorite stack and why?',
  ];

  const persona = `You are ${tweaks.name}, a 24-year-old Mongolian fullstack dev just hired at ${tweaks.company}. You've self-taught through crypto trading (turned $80 into ~$${tweaks.currentProfits.toLocaleString()}), built Node automation bots, AI agents (AutoFarmr), and MERN apps. You're curious, practical, ship-first, slight rough English, confident not cocky. Answer in 2-4 short sentences, first person, no emojis, no markdown headers. Be specific and grounded.`;

  const ask = async (question) => {
    const query = question || q;
    if (!query.trim()) return;
    setLoading(true);
    setAsked(true);
    setA('');
    try {
      const res = await window.claude.complete({
        messages: [
          { role: 'user', content: `${persona}\n\nQuestion from a new teammate: "${query}"\n\nAnswer as ${tweaks.name}:` }
        ]
      });
      setA(res);
    } catch (e) {
      setA("(couldn't reach the model — try again?)");
    }
    setLoading(false);
  };

  return (
    <div className="fade-up" style={{ padding: '28px 34px', fontSize: 14, lineHeight: 1.7 }}>
      <div style={{ color: 'var(--fg-3)' }}><Cm>// ask.ai — talk to a model that knows me</Cm></div>
      <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 26, color: 'var(--fg)', margin: '4px 0 18px', lineHeight: 1.25 }}>
        Ask me anything. <span style={{ color: 'var(--accent)' }}>I'll answer as me.</span>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <span style={{ color: 'var(--accent)', paddingTop: 9 }}>&gt;</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && ask()}
          placeholder="type a question and hit enter…"
          style={{
            flex: 1, background: 'var(--bg-2)', border: '1px solid var(--line)',
            color: 'var(--fg)', padding: '8px 12px', fontFamily: 'var(--mono)', fontSize: 14, outline: 'none',
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
          onBlur={(e) => e.target.style.borderColor = 'var(--line)'}
        />
        <button
          onClick={() => ask()}
          disabled={loading || !q.trim()}
          style={{
            background: loading ? 'var(--bg-3)' : 'var(--accent)', color: loading ? 'var(--fg-3)' : '#0a0a0a',
            border: 'none', padding: '0 16px', fontFamily: 'var(--mono)', fontSize: 13, fontWeight: 600,
            cursor: loading || !q.trim() ? 'not-allowed' : 'pointer', letterSpacing: '0.04em',
          }}
        >
          {loading ? '…' : 'SEND'}
        </button>
      </div>

      {!asked && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => { setQ(s); ask(s); }}
              style={{
                background: 'transparent', border: '1px solid var(--line)', color: 'var(--fg-2)',
                padding: '5px 10px', fontFamily: 'var(--mono)', fontSize: 12, cursor: 'pointer',
                borderRadius: 3,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--line)'; e.currentTarget.style.color = 'var(--fg-2)'; }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {asked && (
        <div style={{ marginTop: 14, padding: 16, background: 'var(--bg-2)', borderLeft: '2px solid var(--accent)', minHeight: 80 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.08em', color: 'var(--fg-3)', marginBottom: 6, textTransform: 'uppercase' }}>
            {tweaks.name.toLowerCase()}@replies
          </div>
          <div style={{ color: 'var(--fg)', whiteSpace: 'pre-wrap' }}>
            {loading ? <span style={{ color: 'var(--fg-3)' }}>thinking<Cursor /></span> : a}
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { WhoamiTab, StackTab, TradesTab, GoalsTab, WeaknessesTab, AskTab });
