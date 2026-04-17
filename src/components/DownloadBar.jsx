import { useState } from 'react'
import { downloadPDF, downloadDOCX, copyText } from '../utils/api'

export default function DownloadBar({ resumeText }) {
  const [pdfLoading, setPdfLoading] = useState(false)
  const [docxLoading, setDocxLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  async function handlePDF() {
    setPdfLoading(true)
    try { await downloadPDF(resumeText) } catch (e) { alert('PDF export failed: ' + e.message) }
    finally { setPdfLoading(false) }
  }

  async function handleDOCX() {
    setDocxLoading(true)
    try { await downloadDOCX(resumeText) } catch (e) { alert('DOCX export failed: ' + e.message) }
    finally { setDocxLoading(false) }
  }

  async function handleCopy() {
    try {
      await copyText(resumeText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch { alert('Copy failed — please select text manually.') }
  }

  return (
    <div className="download-bar">
      <div className="download-bar-left">
        <div className="download-bar-num">↓</div>
        <div>
          <div className="download-bar-title">EXPORT YOUR RESUME</div>
          <div className="download-bar-sub">ATS-optimised · forged and ready to submit</div>
        </div>
      </div>
      <div className="download-buttons">
        <button className="dl-btn dl-pdf" onClick={handlePDF} disabled={pdfLoading}>
          {pdfLoading ? '⏳ Generating...' : 'Export PDF'}
        </button>
        <button className="dl-btn dl-docx" onClick={handleDOCX} disabled={docxLoading}>
          {docxLoading ? '⏳ Generating...' : 'Export DOCX'}
        </button>
        <button className="dl-btn dl-copy" onClick={handleCopy}>
          {copied ? '✓ Copied to Clipboard' : 'Copy Plain Text'}
        </button>
      </div>
    </div>
  )
}