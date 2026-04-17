import Header from '../components/Header'
import ScoreCard from '../components/ScoreCard'
import ResultPanel from '../components/ResultPanel'
import DownloadBar from '../components/DownloadBar'

export default function Result({ result, onReset }) {
  return (
    <div className="page-result">
      <Header onReset={onReset} />

      <div className="result-hero">
        <div className="result-badge">
          <span className="result-badge-dot" />
          OPTIMISATION COMPLETE
        </div>
        <h1 className="result-title">Your ATS-Ready Resume</h1>
        <p className="result-sub">Tailored, scored, and precision-forged for submission.</p>
        <div className="result-divider">
          <span className="result-divider-tick" />
          <span className="result-divider-line" />
          <span className="result-divider-tick" />
        </div>
      </div>

      <ScoreCard
        previous={result.previous_score}
        current={result.ats_score}
        improvements={result.improvements}
      />

      <ResultPanel result={result} />

      <DownloadBar resumeText={result.rewritten_resume} />
    </div>
  )
}