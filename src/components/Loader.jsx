const STEPS = [
  'Parsing your resume...',
  'Analysing job requirements...',
  'Identifying keyword gaps...',
  'Rewriting with Claude AI...',
  'Calculating ATS score...',
]

export default function Loader() {
  return (
    <div className="loader-overlay">
      <div className="loader-inner">
        <div className="loader-blueprint">
          <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Static rings */}
            <circle cx="75" cy="75" r="68" stroke="#0D0701" strokeWidth="2"/>
            <circle cx="75" cy="75" r="52" stroke="#1C0F04" strokeWidth="1" strokeDasharray="5 4"/>
            <circle cx="75" cy="75" r="36" stroke="#0D0701" strokeWidth="1.2"/>
            <circle cx="75" cy="75" r="20" stroke="#7A5642" strokeWidth="1"/>
            {/* Cardinal lines */}
            <line x1="75" y1="7" x2="75" y2="143" stroke="#1C0F04" strokeWidth="0.7" strokeDasharray="3 3"/>
            <line x1="7" y1="75" x2="143" y2="75" stroke="#1C0F04" strokeWidth="0.7" strokeDasharray="3 3"/>
            {/* Tick marks */}
            {Array.from({length:24}).map((_,i) => {
              const a = (i*15)*Math.PI/180
              const isMaj = i%6===0
              return <line key={i}
                x1={75+(isMaj?60:64)*Math.cos(a)} y1={75+(isMaj?60:64)*Math.sin(a)}
                x2={75+68*Math.cos(a)} y2={75+68*Math.sin(a)}
                stroke="#0D0701" strokeWidth={isMaj?2:0.8}
              />
            })}
            {/* Spinning arc */}
            <circle
              cx="75" cy="75" r="60"
              fill="none"
              stroke="#0D0701"
              strokeWidth="3"
              strokeDasharray="45 332"
              strokeLinecap="square"
              className="loader-arc"
            />
            {/* Center */}
            <rect x="70" y="70" width="10" height="10" fill="#0D0701"/>
            <text x="75" y="66" textAnchor="middle" fill="#0D0701" fontSize="12"
              fontWeight="700" fontFamily="Cinzel, serif" letterSpacing="2">RF</text>
            <text x="75" y="84" textAnchor="middle" fill="#7A5642" fontSize="5.5"
              fontFamily="Courier Prime, monospace" letterSpacing="1.2">FORGING</text>
            {/* Corner brackets */}
            <path d="M 4 4 L 4 18 M 4 4 L 18 4" stroke="#0D0701" strokeWidth="2.5" fill="none"/>
            <path d="M 146 4 L 146 18 M 146 4 L 132 4" stroke="#0D0701" strokeWidth="2.5" fill="none"/>
            <path d="M 4 146 L 4 132 M 4 146 L 18 146" stroke="#0D0701" strokeWidth="2.5" fill="none"/>
            <path d="M 146 146 L 146 132 M 146 146 L 132 146" stroke="#0D0701" strokeWidth="2.5" fill="none"/>
          </svg>
        </div>

        <div className="loader-title">Forging Your Resume</div>

        <div className="loader-steps">
          {STEPS.map((step, i) => (
            <div key={i} className="loader-step" style={{ animationDelay: `${i * 1.1}s` }}>
              <span className="loader-step-dot" />
              {step}
            </div>
          ))}
        </div>

        <div className="loader-spec">
          <span>SYS · CLAUDE-SONNET-4</span>
          <span className="loader-spec-sep">—</span>
          <span>ATS · OPTIMISER</span>
        </div>
      </div>
    </div>
  )
}