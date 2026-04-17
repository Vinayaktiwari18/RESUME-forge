export default function ResultPanel({ result }) {
  const { rewritten_resume, keyword_matches = [], missing_keywords = [] } = result

  return (
    <div className="result-panel">
      <div className="keywords-card">
        {keyword_matches.length > 0 && (
          <div className="kw-group">
            <div className="kw-group-label">
              <span className="kw-dot green" />
              MATCHED KEYWORDS
              <span className="kw-count">{keyword_matches.length} found</span>
            </div>
            <div className="chips-row">
              {keyword_matches.map((kw, i) => (
                <span key={i} className="chip chip-green">{kw}</span>
              ))}
            </div>
          </div>
        )}
        {missing_keywords.length > 0 && (
          <div className="kw-group">
            <div className="kw-group-label">
              <span className="kw-dot orange" />
              STILL MISSING
              <span className="kw-count kw-count-warn">{missing_keywords.length} gaps</span>
            </div>
            <div className="chips-row">
              {missing_keywords.map((kw, i) => (
                <span key={i} className="chip chip-orange">{kw}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="resume-output-card">
        <div className="resume-output-bar">
          <div className="output-bar-left">
            <span className="output-bar-title">OPTIMISED RESUME</span>
            <span className="output-bar-sub">plain text · ATS-safe · ready to copy</span>
          </div>
          <div className="output-bar-marks">
            <span className="output-mark">§</span>
          </div>
        </div>
        <pre className="resume-output">{rewritten_resume}</pre>
      </div>
    </div>
  )
}