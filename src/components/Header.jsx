export default function Header({ onReset }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo" onClick={onReset} style={{ cursor: onReset ? 'pointer' : 'default' }}>
          <div className="logo-mark">
            <svg viewBox="0 0 42 42" width="42" height="42" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="21" cy="21" r="19" stroke="#0D0701" strokeWidth="2"/>
              <circle cx="21" cy="21" r="12.5" stroke="#0D0701" strokeWidth="1.2"/>
              <circle cx="21" cy="21" r="5.5" stroke="#7A5642" strokeWidth="1.2"/>
              {[0,45,90,135,180,225,270,315].map(a => {
                const cos = Math.cos(a * Math.PI / 180)
                const sin = Math.sin(a * Math.PI / 180)
                return (
                  <g key={a}>
                    <line
                      x1={21 + 12.5 * cos} y1={21 + 12.5 * sin}
                      x2={21 + 19 * cos} y2={21 + 19 * sin}
                      stroke="#0D0701" strokeWidth="1.5"
                    />
                    {a % 90 === 0 && (
                      <rect
                        x={21 + 17.5 * cos - 1.5}
                        y={21 + 17.5 * sin - 1.5}
                        width="3" height="3"
                        fill="#0D0701"
                      />
                    )}
                  </g>
                )
              })}
              <line x1="2" y1="21" x2="40" y2="21" stroke="#0D0701" strokeWidth="0.7" strokeDasharray="2 3"/>
              <line x1="21" y1="2" x2="21" y2="40" stroke="#0D0701" strokeWidth="0.7" strokeDasharray="2 3"/>
              <text x="21" y="25.5" textAnchor="middle" fill="#0D0701" fontSize="10"
                fontWeight="700" fontFamily="Cinzel, serif" letterSpacing="1.5">RF</text>
            </svg>
          </div>
          <div className="logo-text-wrap">
            <span className="logo-text">ResumeForge</span>
            <span className="logo-sub">ATS · ENGINE · v1.0</span>
          </div>
        </div>
        <div className="header-right">
          {onReset ? (
            <button className="btn-ghost" onClick={onReset}>← Start Over</button>
          ) : (
            <div className="header-tag-wrap">
              <span className="header-dot" />
              <span className="header-tag">Claude Sonnet · Live</span>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}