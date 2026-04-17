export default function JobInput({ value, onChange }) {
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0
  const quality = wordCount < 50 ? 'low' : wordCount < 150 ? 'good' : 'excellent'
  const qualityLabel = { low: 'TOO SHORT', good: 'GOOD', excellent: 'EXCELLENT' }
  const qualityColor = { low: '#8B3E10', good: '#7A5642', excellent: '#2E5C28' }

  return (
    <div className="input-card">
      <div className="input-card-header">
        <span className="input-card-num">02</span>
        <span className="input-card-label">Job Description</span>
        <span className="input-card-hint" style={{ color: wordCount > 0 ? qualityColor[quality] : undefined }}>
          {wordCount > 0 ? `${wordCount}w · ${qualityLabel[quality]}` : 'PASTE JD'}
        </span>
      </div>
      <textarea
        className="resume-textarea"
        placeholder="Paste the complete job description — include role title, responsibilities, required skills, qualifications, and all mentioned tools or technologies..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={16}
      />
    </div>
  )
}