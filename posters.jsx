// 3 poster variations for СҮҮ Хувьцаат Компани — "Таргийн Баяр"
// All posters are 1080x1080 (1:1)

const POSTER_SIZE = 1080;

// Shared helpers
const getTweaks = () => (window.__TWEAKS || {});

// Product placeholder list (using extracted assets)
const PRODUCTS = [
  { src: 'assets/p1.png', name: 'Провита' },
  { src: 'assets/p2.png', name: 'Айраг' },
  { src: 'assets/p3.png', name: 'BIG FIT' },
  { src: 'assets/p4.png', name: 'Сүү' },
  { src: 'assets/p5.png', name: 'Тараг' },
];

// ─────────────────────────────────────────────────────────────
// VARIATION 1 — Editorial / Swiss
// Strict grid, huge display serif, lots of white space, tiny meta
// ─────────────────────────────────────────────────────────────
function PosterEditorial({ tweaks }) {
  const accent = tweaks.accent || '#0047FF';
  const bg = tweaks.bgLight || '#F4F2ED';
  const ink = tweaks.ink || '#0A0F1E';

  return (
    <div style={{
      width: POSTER_SIZE, height: POSTER_SIZE,
      background: bg, color: ink,
      fontFamily: '"Inter", "Helvetica Neue", sans-serif',
      position: 'relative', overflow: 'hidden',
      display: 'grid',
      gridTemplateColumns: 'repeat(12, 1fr)',
      gridTemplateRows: 'auto auto 1fr auto',
      padding: '56px 64px 56px',
      gap: '0 24px',
      boxSizing: 'border-box',
    }}>
      {/* top meta row */}
      <div style={{
        gridColumn: '1 / 5', gridRow: 1,
        fontSize: 13, fontWeight: 500, letterSpacing: '0.12em',
        textTransform: 'uppercase', color: ink,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 14, fontWeight: 700, fontFamily: 'serif' }}>С</div>
        СҮҮ Хувьцаат Компани
      </div>
      <div style={{
        gridColumn: '10 / 13', gridRow: 1, textAlign: 'right',
        fontSize: 13, fontWeight: 500, letterSpacing: '0.12em',
        textTransform: 'uppercase', color: ink,
      }}>
        Издание №01 · 2026
      </div>

      {/* hairline */}
      <div style={{
        gridColumn: '1 / 13', gridRow: 2,
        height: 1, background: ink, marginTop: 24, marginBottom: 40,
      }} />

      {/* Big headline */}
      <div style={{
        gridColumn: '1 / 13', gridRow: 3,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{
            fontSize: 24, fontWeight: 500,
            letterSpacing: '0.02em',
            color: accent,
            marginBottom: 24,
          }}>Хонжворт хөтөлбөр — Зун 2026</div>
          <h1 style={{
            fontFamily: '"Fraunces", "Tiempos Headline", Georgia, serif',
            fontSize: 220, fontWeight: 500,
            lineHeight: 0.88, letterSpacing: '-0.04em',
            margin: 0,
          }}>
            Таргийн<br />
            <span style={{ fontStyle: 'italic', fontWeight: 400 }}>баяр.</span>
          </h1>
          <div style={{
            fontSize: 22, fontWeight: 400, lineHeight: 1.4,
            marginTop: 32, maxWidth: 520, color: ink,
          }}>
            Сүү, тараг, айрагныхаа хонжвортой <br/>
            баримтыг хадгалаарай.
          </div>
        </div>

        {/* bottom: products row + prize */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          alignItems: 'end', marginTop: 60, gap: 40,
        }}>
          <div style={{ display: 'flex', gap: 4 }}>
            {PRODUCTS.map((p, i) => (
              <div key={i} style={{
                width: 76, height: 76, borderRadius: 4,
                background: '#fff', border: `1px solid ${ink}15`,
                overflow: 'hidden', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <img src={p.src} style={{ width: '160%', height: '160%', objectFit: 'cover' }} alt="" />
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.6 }}>
              Гран При
            </div>
            <div style={{
              fontFamily: '"Fraunces", Georgia, serif', fontSize: 44, fontWeight: 500,
              lineHeight: 1, marginTop: 6,
            }}>
              65<span style={{ fontStyle: 'italic', fontSize: 30 }}>″</span> Smart TV
            </div>
          </div>
        </div>
      </div>

      {/* bottom hairline + page meta */}
      <div style={{
        gridColumn: '1 / 13', gridRow: 4,
        marginTop: 36, borderTop: `1px solid ${ink}`,
        paddingTop: 16, display: 'flex', justifyContent: 'space-between',
        fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase',
        fontWeight: 500,
      }}>
        <span>suucompany.mn</span>
        <span>4 × 500,000₮ эрхийн бичиг</span>
        <span>Сугалаа — 09.30</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// VARIATION 2 — Brutalist / Big Type
// Heavy type, monospace numerics, cyan grid, very confident
// ─────────────────────────────────────────────────────────────
function PosterBrutalist({ tweaks }) {
  const blue = tweaks.brutBlue || '#1B4FE8';
  const cyan = tweaks.brutCyan || '#7AD9F5';
  const paper = tweaks.brutPaper || '#F6F6F2';
  const ink = '#0A0A0A';

  return (
    <div style={{
      width: POSTER_SIZE, height: POSTER_SIZE,
      background: paper, color: ink,
      fontFamily: '"Archivo", "Helvetica Neue", sans-serif',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* grid lines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(to right, ${ink}08 1px, transparent 1px)`,
        backgroundSize: `${POSTER_SIZE/12}px 100%`,
      }} />

      {/* Top band */}
      <div style={{
        height: 72, background: ink, color: paper,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 40px',
        fontFamily: '"JetBrains Mono", "Courier New", monospace',
        fontSize: 15, letterSpacing: '0.08em',
      }}>
        <span>[ СҮҮ.Хвк — ТАРГИЙН БАЯР ]</span>
        <span>2026 / ЗУН / №01</span>
      </div>

      {/* Huge headline block */}
      <div style={{
        padding: '40px 40px 0',
        position: 'relative',
      }}>
        <div style={{
          fontFamily: '"Archivo Black", "Helvetica Neue", sans-serif',
          fontSize: 320, fontWeight: 900,
          lineHeight: 0.82, letterSpacing: '-0.055em',
          color: ink,
          textTransform: 'uppercase',
        }}>
          ТАРГ<span style={{ color: blue }}>Ы</span>Н
        </div>
        <div style={{
          fontFamily: '"Archivo Black", "Helvetica Neue", sans-serif',
          fontSize: 320, fontWeight: 900,
          lineHeight: 0.82, letterSpacing: '-0.055em',
          color: blue,
          textTransform: 'uppercase',
          WebkitTextStroke: `3px ${blue}`,
          color: 'transparent',
          marginTop: -12,
        }}>
          БАЯР.
        </div>
      </div>

      {/* row of prize tiles */}
      <div style={{
        position: 'absolute', bottom: 40, left: 40, right: 40,
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
        gap: 12,
      }}>
        {/* Grand prize */}
        <div style={{
          background: blue, color: '#fff', padding: 24,
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          aspectRatio: '1',
        }}>
          <div style={{
            fontFamily: '"JetBrains Mono", monospace', fontSize: 12,
            letterSpacing: '0.12em',
          }}>01 — ГРАН ПРИ</div>
          <div>
            <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 0.85, letterSpacing: '-0.04em' }}>
              65″
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 8 }}>
              SMART TV
            </div>
          </div>
        </div>
        {/* 3 voucher tiles */}
        {[1,2,3].map(i => (
          <div key={i} style={{
            background: '#fff', padding: 16,
            border: `2px solid ${ink}`,
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            aspectRatio: '1',
          }}>
            <div style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
              letterSpacing: '0.12em',
            }}>0{i+1} — ШАГНАЛ</div>
            <div>
              <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 0.9, letterSpacing: '-0.03em' }}>
                500K
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4, color: blue }}>
                эрхийн бичиг
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* floating products strip */}
      <div style={{
        position: 'absolute', top: 480, right: 40,
        display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        {PRODUCTS.slice(0, 5).map((p, i) => (
          <div key={i} style={{
            width: 72, height: 72, background: cyan,
            border: `2px solid ${ink}`, overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <img src={p.src} style={{ width: '180%', height: '180%', objectFit: 'cover' }} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// VARIATION 3 — Poster / Ticket metaphor
// Ticket-stub treatment, perforated edge, numbered badge
// ─────────────────────────────────────────────────────────────
function PosterTicket({ tweaks }) {
  const blue = tweaks.ticketBlue || '#0F3BFF';
  const sky = tweaks.ticketSky || '#E9F1FF';
  const ink = '#0A0F2E';
  const cream = '#FFF9EF';

  return (
    <div style={{
      width: POSTER_SIZE, height: POSTER_SIZE,
      background: `radial-gradient(ellipse at top, ${sky}, ${cream} 70%)`,
      color: ink, position: 'relative', overflow: 'hidden',
      fontFamily: '"Inter", "Helvetica Neue", sans-serif',
    }}>
      {/* subtle noise overlay */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.4,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
        mixBlendMode: 'multiply', pointerEvents: 'none',
      }} />

      {/* giant circular badge top-right */}
      <div style={{
        position: 'absolute', top: -140, right: -140,
        width: 560, height: 560, borderRadius: '50%',
        background: blue, color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transform: 'rotate(-8deg)',
      }}>
        <div style={{ textAlign: 'center', paddingLeft: 80, paddingBottom: 80 }}>
          <div style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 18, letterSpacing: '0.3em', opacity: 0.85,
          }}>GRAND PRIZE</div>
          <div style={{
            fontFamily: '"Fraunces", serif',
            fontSize: 140, fontWeight: 500, lineHeight: 0.9,
            letterSpacing: '-0.04em', marginTop: 4,
          }}>
            65<span style={{ fontStyle: 'italic' }}>″</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '0.2em', marginTop: 4 }}>
            SMART TV
          </div>
        </div>
      </div>

      {/* Top left brand */}
      <div style={{
        position: 'absolute', top: 56, left: 64,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 10, background: ink, color: cream,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'serif', fontSize: 22, fontWeight: 700,
        }}>С</div>
        <div style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.2 }}>
          СҮҮ Хувьцаат<br />Компани
        </div>
      </div>

      {/* Main ticket card */}
      <div style={{
        position: 'absolute', left: 64, bottom: 64, right: 64, top: 340,
        display: 'flex',
        boxShadow: '0 30px 60px -20px rgba(10,15,46,0.25), 0 10px 20px -10px rgba(10,15,46,0.15)',
        borderRadius: 20, overflow: 'hidden',
      }}>
        {/* main ticket body */}
        <div style={{
          flex: 1, background: cream, padding: '48px 48px 48px 48px',
          position: 'relative',
        }}>
          <div style={{
            fontFamily: '"JetBrains Mono", monospace', fontSize: 13,
            letterSpacing: '0.25em', color: blue, fontWeight: 600,
          }}>ADMIT · ONE · ХОНЖВОРТ</div>
          <h1 style={{
            fontFamily: '"Fraunces", "Tiempos Headline", Georgia, serif',
            fontSize: 120, fontWeight: 500, lineHeight: 0.9,
            letterSpacing: '-0.035em', margin: '12px 0 0',
            color: ink,
          }}>
            Таргийн<br/>
            <span style={{ fontStyle: 'italic', color: blue }}>баяр</span>
          </h1>

          <div style={{
            position: 'absolute', bottom: 48, left: 48, right: 48,
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          }}>
            <div style={{ display: 'flex', gap: 6 }}>
              {PRODUCTS.map((p, i) => (
                <div key={i} style={{
                  width: 68, height: 68, borderRadius: '50%',
                  background: '#fff',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                  overflow: 'hidden',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <img src={p.src} style={{ width: '170%', height: '170%', objectFit: 'cover' }} alt="" />
                </div>
              ))}
            </div>
            <div style={{
              fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase',
              color: ink, textAlign: 'right',
            }}>
              Сугалаа<br/>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 20, letterSpacing: 0 }}>
                09 / 30 / 26
              </span>
            </div>
          </div>
        </div>

        {/* perforated edge */}
        <div style={{
          width: 2, background: 'transparent',
          backgroundImage: `linear-gradient(to bottom, ${ink}55 50%, transparent 50%)`,
          backgroundSize: '2px 14px',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: -14, left: -13, width: 28, height: 28,
            background: `radial-gradient(ellipse at top, ${sky}, ${cream} 70%)`,
            borderRadius: '50%',
          }}/>
          <div style={{
            position: 'absolute', bottom: -14, left: -13, width: 28, height: 28,
            background: cream, borderRadius: '50%',
          }}/>
        </div>

        {/* stub */}
        <div style={{
          width: 240, background: blue, color: '#fff',
          padding: 32, display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
              letterSpacing: '0.2em', opacity: 0.75,
            }}>NO.</div>
            <div style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: 36,
              fontWeight: 700, marginTop: 2,
            }}>0026</div>
          </div>
          <div>
            <div style={{ fontSize: 12, letterSpacing: '0.2em', opacity: 0.75, textTransform: 'uppercase' }}>
              + 4 Шагнал
            </div>
            <div style={{
              fontFamily: '"Fraunces", serif', fontSize: 40, fontWeight: 500,
              lineHeight: 1, marginTop: 4,
            }}>
              500<span style={{ fontStyle: 'italic', fontSize: 28 }}>K</span>
            </div>
            <div style={{ fontSize: 12, marginTop: 4, opacity: 0.85 }}>эрхийн бичиг × 4</div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PosterEditorial, PosterBrutalist, PosterTicket, PRODUCTS });
