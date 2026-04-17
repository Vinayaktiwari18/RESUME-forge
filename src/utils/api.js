import axios from 'axios'

const API = '/api/resume'

export async function optimizeResume({ resumeFile, pastedResume, jobDescription }) {
  const fd = new FormData()
  if (resumeFile) fd.append('resumeFile', resumeFile)
  if (pastedResume) fd.append('pastedResume', pastedResume)
  fd.append('jobDescription', jobDescription)

  const { data } = await axios.post(`${API}/optimize`, fd, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 90000,
  })
  return data
}

export async function downloadPDF(resumeText) {
  const res = await axios.post(
    `${API}/download/pdf`,
    { resumeText },
    { responseType: 'blob', timeout: 30000 }
  )
  _trigger(res.data, 'ResumeForge_ATS_Resume.pdf', 'application/pdf')
}

export async function downloadDOCX(resumeText) {
  const res = await axios.post(
    `${API}/download/docx`,
    { resumeText },
    { responseType: 'blob', timeout: 30000 }
  )
  _trigger(
    res.data,
    'ResumeForge_ATS_Resume.docx',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  )
}

export async function copyText(text) {
  await navigator.clipboard.writeText(text)
}

function _trigger(blob, filename, type) {
  const url = URL.createObjectURL(new Blob([blob], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 100)
}