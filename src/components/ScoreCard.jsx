import { useEffect, useState } from 'react'

function ScoreRing({ score, dark = false, size = 120 }) {
  const [live, setLive] = useState(0)
  const r = 44
  const circ = 2 * Math.PI * r

  useEffect(() => {
    const t = setTimeout(() => setLive(score), 150)
    return () => clearTimeout(t)
  }, [score])

  const offset = circ - (live / 100) * circ
  const ringColor = dark ? '#0D0701' : '#7A5642'

  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Track */}
      <circle cx="50" cy="50" r={r} fill="none" stroke="#DFC9A8" strokeWidth="9"/>
      {/* Dashed overlay */}
      <circle cx="50" cy="50" r={r} fill="none" stroke="#1C0F04" strokeWidth="0.5" strokeDasharray="2 3"/>
      {/* Progress arc */}
      <circle
        cx="50" cy="50" r={r} fill="none"
        stroke={ringColor} strokeWidth="9"
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="square"
        transform="rotate(-90 50 50)"
        style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(0.4, 0, 0.2, 1)' }}
      />
      {/* Cardinal ticks */}
      {[0,90,180,270].map(a => (
        <line key={a}
          x1={50 + 39 * Math.cos(a * Math.PI / 180)}
          y1={50 + 39 * Math.sin(a * Math.PI / 180)}
          x2={50 + 44 * Math.cos(a * Math.PI / 180)}
          y2={50 + 44 * Math.sin(a * Math.PI / 180)}
          stroke={ringColor} strokeWidth="3"
        />
      ))}
      {/* Score text */}
      <text x="50" y="46" textAnchor="middle" dominantBaseline="central"
        fill={ringColor} fontSize="24" fontWeight="700" fontFamily="Cinzel, serif">
        {live}
      </text>
      <text x="50" y="62" textAnchor="middle"
        fill="#7A5642" fontSize="7" fontFamily="Courier Prime, monospace" letterSpacing="1">
        / 100
      </text>
    </svg>
  )
}

export default function ScoreCard({ previous, current, improvements }) {
  const delta = current - previous

  return (
    <div className="score-section">
      <div className="score-cards-row">
        <div className="score-card">
          <ScoreRing score={previous} dark={false} />
          <div className="score-card-label">BEFORE</div>
          <div className="score-card-sub">Original resume</div>
        </div>

        <div className="score-arrow">
          <div className="score-arrow-line" />
          <div className="score-arrow-head">›</div>
          <div className="score-arrow-line" />
          <span className={`delta-badge ${delta >= 0 ? 'positive' : 'negative'}`}>
            {delta > 0 ? '+' : ''}{delta} pts
          </span>
        </div>

        <div className="score-card">
          <ScoreRing score={current} dark={true} />
          <div className="score-card-label">AFTER</div>
          <div className="score-card-sub">Optimised resume</div>
        </div>

        <div className="score-divider" />

        <div className="score-card">
          <div className="imp-count">{improvements?.length ?? 0}</div>
          <div className="score-card-label">CHANGES</div>
          <div className="score-card-sub">Improvements applied</div>
        </div>
      </div>

      {improvements?.length > 0 && (
        <div className="improvements-list">
          <div className="improvements-header">
            <span className="imp-header-tick">§</span>
            IMPROVEMENTS APPLIED
          </div>
          {improvements.map((imp, i) => (
            <div key={i} className="improvement-row">
              <span className="imp-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="imp-sep">—</span>
              <span>{imp}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}