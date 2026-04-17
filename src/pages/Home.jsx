import { useState } from 'react'
import Header from '../components/Header'
import ResumeInput from '../components/ResumeInput'
import JobInput from '../components/JobInput'
import Loader from '../components/Loader'
import DotField from '../components/DotField'
import { useResumeForge } from '../hooks/useResumeForge'

/* ── Tesla-map compass ─────────────────────────────────────────── */
function TeslaCompass() {
  const cx = 400
  const cy = 310
  const radii = [260, 220, 175, 138, 100, 68, 42, 22]
  const spokeCount = 24
  const labelRadius = 240

  // Numbers around the outermost ring (like Tesla map)
  const outerNums = Array.from({ length: 36 }, (_, i) => i * 4)

  // Inner web: connect every point on r=175 ring to every 3rd point
  const webPoints = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2
    return { x: cx + 175 * Math.cos(a), y: cy + 175 * Math.sin(a) }
  })

  // Star polygon lines (connect point i to point i+4, i+7, i+5)
  const starLines = []
  for (let i = 0; i < 12; i++) {
    ;[4, 5, 7].forEach(skip => {
      const j = (i + skip) % 12
      starLines.push({ x1: webPoints[i].x, y1: webPoints[i].y, x2: webPoints[j].x, y2: webPoints[j].y })
    })
  }

  // Dial ticks — 144 ticks like Tesla's system
  const ticks = Array.from({ length: 144 }, (_, i) => {
    const a = (i / 144) * Math.PI * 2 - Math.PI / 2
    const isMajor = i % 12 === 0
    const isMid = i % 4 === 0
    const r1 = isMajor ? 248 : isMid ? 252 : 255
    return {
      a, r1,
      x1: cx + r1 * Math.cos(a), y1: cy + r1 * Math.sin(a),
      x2: cx + 260 * Math.cos(a), y2: cy + 260 * Math.sin(a),
      w: isMajor ? 2 : isMid ? 1.2 : 0.5,
    }
  })

  // Spoke lines to outer ring
  const spokes = Array.from({ length: spokeCount }, (_, i) => {
    const a = (i / spokeCount) * Math.PI * 2 - Math.PI / 2
    const isCardinal = i % 6 === 0
    return {
      x1: cx + 22 * Math.cos(a), y1: cy + 22 * Math.sin(a),
      x2: cx + 260 * Math.cos(a), y2: cy + 260 * Math.sin(a),
      w: isCardinal ? 1.8 : 0.6,
      dash: isCardinal ? undefined : '4 3',
    }
  })

  // Outer label numbers (every 10 degrees)
  const dialNums = Array.from({ length: 36 }, (_, i) => {
    const val = i * 10
    const a = (i / 36) * Math.PI * 2 - Math.PI / 2
    const r = 272
    return { val, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
  })

  // Compass needle (sharp diamond pointer like Tesla)
  const needlePoints = `
    ${cx},${cy - 130}
    ${cx + 7},${cy}
    ${cx},${cy + 40}
    ${cx - 7},${cy}
  `

  return (
    <div style={{
      position: 'absolute', top: '50%', left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 'min(800px, 98vw)', height: 'min(800px, 98vw)',
      pointerEvents: 'none', zIndex: 1,
    }}>
      <svg viewBox="0 0 800 620" style={{ width: '100%', height: '100%', overflow: 'visible' }}
        xmlns="http://www.w3.org/2000/svg">

        {/* ── Concentric rings ── */}
        {radii.map((r, i) => (
          <circle key={r} cx={cx} cy={cy} r={r}
            fill="none"
            stroke="#0D0701"
            strokeWidth={i === 0 ? 2.2 : i === 1 ? 1.6 : i < 4 ? 1.2 : 0.8}
            strokeDasharray={i === 3 || i === 5 ? '4 3' : undefined}
          />
        ))}

        {/* ── Dial ticks ── */}
        {ticks.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
            stroke="#0D0701" strokeWidth={t.w} />
        ))}

        {/* ── Spokes ── */}
        {spokes.map((s, i) => (
          <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
            stroke="#0D0701" strokeWidth={s.w}
            strokeDasharray={s.dash}
          />
        ))}

        {/* ── Tesla-style inner web (star polygon) ── */}
        {starLines.map((l, i) => (
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke="#1C0F04" strokeWidth="0.7" strokeOpacity="0.6"
          />
        ))}

        {/* ── Web node dots ── */}
        {webPoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4"
            fill="#FFF2E1" stroke="#0D0701" strokeWidth="1.8"
          />
        ))}

        {/* ── Dial numbers ── */}
        {dialNums.map(({ val, x, y }, i) => (
          <text key={i} x={x} y={y}
            textAnchor="middle" dominantBaseline="central"
            fill="#0D0701" fontSize="7.5"
            fontFamily="Courier Prime, monospace"
            fontWeight="700"
          >{val}</text>
        ))}

        {/* ── Cardinal degree marks ── */}
        {[
          { label: '0', x: cx, y: cy - 285 },
          { label: '90', x: cx + 295, y: cy },
          { label: '180', x: cx, y: cy + 285 },
          { label: '270', x: cx - 295, y: cy },
        ].map(({ label, x, y }) => (
          <text key={label} x={x} y={y}
            textAnchor="middle" dominantBaseline="central"
            fill="#0D0701" fontSize="9" fontWeight="700"
            fontFamily="Courier Prime, monospace"
          >{label}°</text>
        ))}

        {/* ── Dimension arrow lines (N/S/E/W) ── */}
        <line x1={cx} y1={cy - 260} x2={cx} y2={cy - 300} stroke="#0D0701" strokeWidth="1.5"/>
        <polygon points={`${cx},${cy-308} ${cx-4},${cy-296} ${cx+4},${cy-296}`} fill="#0D0701"/>
        <line x1={cx} y1={cy + 260} x2={cx} y2={cy + 300} stroke="#0D0701" strokeWidth="1.5"/>
        <polygon points={`${cx},${cy+308} ${cx-4},${cy+296} ${cx+4},${cy+296}`} fill="#0D0701"/>
        <line x1={cx - 260} y1={cy} x2={cx - 300} y2={cy} stroke="#0D0701" strokeWidth="1.5"/>
        <polygon points={`${cx-308},${cy} ${cx-296},${cy-4} ${cx-296},${cy+4}`} fill="#0D0701"/>
        <line x1={cx + 260} y1={cy} x2={cx + 300} y2={cy} stroke="#0D0701" strokeWidth="1.5"/>
        <polygon points={`${cx+308},${cy} ${cx+296},${cy-4} ${cx+296},${cy+4}`} fill="#0D0701"/>

        {/* ── Inner ring nodes at 100 radius ── */}
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2 - Math.PI / 2
          return (
            <g key={i}>
              <circle cx={cx + 100 * Math.cos(a)} cy={cy + 100 * Math.sin(a)} r="5"
                fill="#FFF2E1" stroke="#0D0701" strokeWidth="2"
              />
              {/* Line from inner ring node to 175 ring */}
              <line
                x1={cx + 100 * Math.cos(a)} y1={cy + 100 * Math.sin(a)}
                x2={cx + 175 * Math.cos(a)} y2={cy + 175 * Math.sin(a)}
                stroke="#0D0701" strokeWidth="0.8"
              />
            </g>
          )
        })}

        {/* ── Square nodes at 68 (cardinal only) ── */}
        {[0, 90, 180, 270].map((deg, i) => {
          const a = (deg - 90) * Math.PI / 180
          return (
            <rect key={i}
              x={cx + 68 * Math.cos(a) - 5} y={cy + 68 * Math.sin(a) - 5}
              width="10" height="10"
              fill="#0D0701"
            />
          )
        })}

        {/* ── Compass needle ── */}
        <polygon points={needlePoints} fill="#0D0701" />
        <polygon
          points={`${cx},${cy + 40} ${cx + 7},${cy} ${cx},${cy + 120} ${cx - 7},${cy}`}
          fill="#7A5642"
        />

        {/* ── Center bull's-eye ── */}
        <circle cx={cx} cy={cy} r="16" fill="#FFF2E1" stroke="#0D0701" strokeWidth="2.5"/>
        <circle cx={cx} cy={cy} r="7" fill="#0D0701"/>
        <circle cx={cx} cy={cy} r="3" fill="#7A5642"/>

        {/* ── Annotation blocks (Tesla style) ── */}
        <text x={cx + 135} y={cy - 225} fill="#0D0701" fontSize="7"
          fontFamily="Courier Prime, monospace" letterSpacing="1">ENGINE SPEC:</text>
        <text x={cx + 135} y={cy - 215} fill="#3B2010" fontSize="7"
          fontFamily="Courier Prime, monospace" letterSpacing="1">RESUMEFORGE ATS</text>
        <text x={cx + 135} y={cy - 205} fill="#3B2010" fontSize="7"
          fontFamily="Courier Prime, monospace" letterSpacing="0.8">CLAUDE AI · REAL-TIME</text>
        <text x={cx + 135} y={cy - 195} fill="#7A5642" fontSize="6.5"
          fontFamily="Courier Prime, monospace">ATS-OPTIMIZATION ENGINE</text>

        {/* Callout line to annotation */}
        <line x1={cx + 130} y1={cy - 210} x2={cx + 98} y2={cy - 185}
          stroke="#1C0F04" strokeWidth="0.8"/>
        <circle cx={cx + 98} cy={cy - 185} r="2.5" fill="#1C0F04"/>

        {/* ── Data flow label (bottom-right) ── */}
        <text x={cx + 200} y={cy + 200} fill="#1C0F04" fontSize="7"
          fontFamily="Courier Prime, monospace" letterSpacing="0.8">DATE: {new Date().getFullYear()}</text>
        <text x={cx + 200} y={cy + 212} fill="#7A5642" fontSize="7"
          fontFamily="Courier Prime, monospace">CLASS: ATS-OPT</text>

        {/* ── Star rosette top-left (Tesla corner ornament) ── */}
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2
          const x1 = cx - 220 + 14 * Math.cos(a)
          const y1 = cy - 220 + 14 * Math.sin(a)
          const x2 = cx - 220 + 28 * Math.cos(a + Math.PI / 8)
          const y2 = cy - 220 + 28 * Math.sin(a + Math.PI / 8)
          return <line key={i} x1={cx - 220} y1={cy - 220} x2={x1} y2={y1}
            stroke="#0D0701" strokeWidth="1.5"/>
        })}
        <circle cx={cx - 220} cy={cy - 220} r="14" fill="none" stroke="#0D0701" strokeWidth="1.2"/>
        <circle cx={cx - 220} cy={cy - 220} r="5" fill="#0D0701"/>

        {/* Bottom-right star ornament */}
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2
          return <line key={i}
            x1={cx + 220} y1={cy + 200}
            x2={cx + 220 + 14 * Math.cos(a)} y2={cy + 200 + 14 * Math.sin(a)}
            stroke="#0D0701" strokeWidth="1.5"/>
        })}
        <circle cx={cx + 220} cy={cy + 200} r="14" fill="none" stroke="#0D0701" strokeWidth="1.2"/>
        <circle cx={cx + 220} cy={cy + 200} r="5" fill="#0D0701"/>

        {/* ── Corner bracket marks (full frame) ── */}
        <path d="M 20 20 L 20 50 M 20 20 L 50 20" stroke="#0D0701" strokeWidth="2.5" fill="none"/>
        <path d="M 780 20 L 780 50 M 780 20 L 750 20" stroke="#0D0701" strokeWidth="2.5" fill="none"/>
        <path d="M 20 600 L 20 570 M 20 600 L 50 600" stroke="#0D0701" strokeWidth="2.5" fill="none"/>
        <path d="M 780 600 L 780 570 M 780 600 L 750 600" stroke="#0D0701" strokeWidth="2.5" fill="none"/>

        {/* ── Header spec text (top bar) ── */}
        <text x="30" y="14" fill="#0D0701" fontSize="7"
          fontFamily="Courier Prime, monospace" letterSpacing="1.5"
          fontWeight="700">RESUMEFORGE · ATS ENGINE · REV.02</text>
        <text x="530" y="14" fill="#7A5642" fontSize="7"
          fontFamily="Courier Prime, monospace" letterSpacing="1">CLAUDE AI · PRECISION OPTIMIZER</text>
      </svg>
    </div>
  )
}

/* ── Main Home page ──────────────────────────────────────────────── */
export default function Home({ onResult }) {
  const [resumeFile, setResumeFile] = useState(null)
  const [resumeText, setResumeText] = useState('')
  const [jobDesc, setJobDesc] = useState('')
  const { loading, error, forge } = useResumeForge()

  async function handleSubmit() {
    const result = await forge({
      resumeFile,
      pastedResume: resumeText,
      jobDescription: jobDesc,
    })
    if (result) onResult(result)
  }

  return (
    <>
      {loading && <Loader />}

      {/* ── Full-page DotField background ── */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        pointerEvents: 'none',
      }}>
        <DotField
          dotRadius={1.2}
          dotSpacing={20}
          bulgeStrength={38}
          glowRadius={200}
          sparkle={false}
          waveAmplitude={0}
          cursorRadius={280}
          cursorForce={0.12}
          gradientFrom="rgba(28, 15, 4, 0.30)"
          gradientTo="rgba(58, 32, 16, 0.18)"
          glowColor="rgba(28,15,4,0.12)"
          bulgeOnly={true}
        />
      </div>

      <div className="page-home" style={{ position: 'relative', zIndex: 1 }}>
        <Header />

        {/* ── Hero ── */}
        <section className="hero">
          <TeslaCompass />
          <div className="hero-content">
            <div className="hero-pill">
              <span className="hero-pill-dot" />
              Claude AI · ATS Optimization Engine
            </div>
            <h1 className="hero-title">
              Forge a Resume<br />
              <em className="hero-em">Jobs Can't Ignore</em>
            </h1>
            <p className="hero-sub">
              Submit your resume alongside any job description. The engine rewrites,
              keyword-matches, and precision-scores your resume for maximum ATS
              pass rate — in under twenty seconds.
            </p>
            <div className="hero-specs">
              <span className="spec-item">◦ Keyword Analysis</span>
              <span className="spec-div">·</span>
              <span className="spec-item">◦ Section Rewriting</span>
              <span className="spec-div">·</span>
              <span className="spec-item">◦ ATS Scoring</span>
              <span className="spec-div">·</span>
              <span className="spec-item">◦ PDF · DOCX Export</span>
            </div>
          </div>
        </section>

        <div className="section-rule">
          <span className="rule-label">INPUT SPECIFICATIONS</span>
        </div>

        <div className="inputs-grid">
          <ResumeInput
            file={resumeFile}
            text={resumeText}
            onFileChange={setResumeFile}
            onTextChange={setResumeText}
          />
          <JobInput value={jobDesc} onChange={setJobDesc} />
        </div>

        {error && (
          <div className="error-banner">
            <span className="error-icon">⚠</span>
            {error}
          </div>
        )}

        <div className="cta-wrap">
          <button className="forge-btn" onClick={handleSubmit} disabled={loading}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="forge-icon-svg">
              <path d="M13 2L4.5 13.5H12L11 22L19.5 10.5H12L13 2Z"
                stroke="currentColor" strokeWidth="2" strokeLinejoin="round"
                fill="currentColor" fillOpacity="0.15" />
            </svg>
            Forge My Resume
          </button>
          <p className="cta-hint">[ No Account · Data Never Stored · ~15 Seconds ]</p>
        </div>

        <footer className="site-footer">
          <div className="footer-inner">
            <span className="footer-brand">RESUMEFORGE</span>
            <div className="footer-sep-line" />
            <span className="footer-sub">100% Private · Stateless · Powered by Claude</span>
            <div className="footer-sep-line" />
            <span className="footer-coord">SYS_REF: 2026-RF-001</span>
          </div>
        </footer>
      </div>
    </>
  )
}