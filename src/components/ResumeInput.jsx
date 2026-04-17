import { useState, useRef } from 'react'

export default function ResumeInput({ file, text, onFileChange, onTextChange }) {
  const [mode, setMode] = useState('upload')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef()

  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false)
    const f = e.dataTransfer.files[0]; if (f) onFileChange(f)
  }
  const handleFileInput = (e) => { const f = e.target.files[0]; if (f) onFileChange(f) }
  const handleRemove = (e) => {
    e.stopPropagation(); onFileChange(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="input-card">
      <div className="input-card-header">
        <span className="input-card-num">01</span>
        <span className="input-card-label">Your Resume</span>
        <span className="input-card-hint">PDF · DOCX</span>
      </div>

      <div className="toggle-row">
        <button className={`toggle-btn ${mode === 'upload' ? 'active' : ''}`} onClick={() => setMode('upload')}>
          ↑ Upload File
        </button>
        <button className={`toggle-btn ${mode === 'paste' ? 'active' : ''}`} onClick={() => setMode('paste')}>
          ✎ Paste Text
        </button>
      </div>

      {mode === 'upload' ? (
        <div
          className={`drop-zone ${dragging ? 'dragging' : ''} ${file ? 'has-file' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => !file && inputRef.current.click()}
        >
          <input ref={inputRef} type="file" accept=".pdf,.docx" onChange={handleFileInput} style={{ display: 'none' }} />
          {file ? (
            <div className="drop-zone-file">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="4" y="2" width="16" height="22" rx="1" stroke="#0D0701" strokeWidth="2"/>
                <line x1="8" y1="9" x2="16" y2="9" stroke="#0D0701" strokeWidth="1.5"/>
                <line x1="8" y1="13" x2="16" y2="13" stroke="#0D0701" strokeWidth="1.5"/>
                <line x1="8" y1="17" x2="13" y2="17" stroke="#0D0701" strokeWidth="1.5"/>
                <rect x="14" y="16" width="10" height="10" fill="#FFF2E1" stroke="#0D0701" strokeWidth="2"/>
                <line x1="19" y1="18" x2="19" y2="24" stroke="#2E5C28" strokeWidth="2"/>
                <line x1="16" y1="22" x2="19" y2="25" stroke="#2E5C28" strokeWidth="2"/>
                <line x1="22" y1="22" x2="19" y2="25" stroke="#2E5C28" strokeWidth="2"/>
              </svg>
              <div className="file-info">
                <span className="file-name">{file.name}</span>
                <span className="file-size">{(file.size / 1024).toFixed(0)} KB · READY</span>
              </div>
              <button className="remove-file" onClick={handleRemove}>✕</button>
            </div>
          ) : (
            <div className="drop-zone-empty">
              <div className="drop-icon-wrap">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="8" y="4" width="24" height="32" rx="1" stroke="#0D0701" strokeWidth="2.5"/>
                  <line x1="13" y1="13" x2="27" y2="13" stroke="#0D0701" strokeWidth="2"/>
                  <line x1="13" y1="18" x2="27" y2="18" stroke="#0D0701" strokeWidth="2"/>
                  <line x1="13" y1="23" x2="21" y2="23" stroke="#0D0701" strokeWidth="2"/>
                  <line x1="24" y1="30" x2="24" y2="44" stroke="#0D0701" strokeWidth="2.5"/>
                  <line x1="17" y1="38" x2="24" y2="44" stroke="#0D0701" strokeWidth="2.5" strokeLinejoin="round"/>
                  <line x1="31" y1="38" x2="24" y2="44" stroke="#0D0701" strokeWidth="2.5" strokeLinejoin="round"/>
                  {/* Corner marks */}
                  <path d="M 1 1 L 1 9 M 1 1 L 9 1" stroke="#1C0F04" strokeWidth="1.5" fill="none"/>
                  <path d="M 47 1 L 47 9 M 47 1 L 39 1" stroke="#1C0F04" strokeWidth="1.5" fill="none"/>
                  <path d="M 1 47 L 1 39 M 1 47 L 9 47" stroke="#1C0F04" strokeWidth="1.5" fill="none"/>
                  <path d="M 47 47 L 47 39 M 47 47 L 39 47" stroke="#1C0F04" strokeWidth="1.5" fill="none"/>
                </svg>
              </div>
              <div className="drop-text">Drop PDF or DOCX here</div>
              <div className="drop-sub">or click to browse · max 5 MB</div>
            </div>
          )}
        </div>
      ) : (
        <textarea
          className="resume-textarea"
          placeholder="Paste your full resume here — include all sections: summary, experience, education, skills..."
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          rows={12}
        />
      )}
    </div>
  )
}