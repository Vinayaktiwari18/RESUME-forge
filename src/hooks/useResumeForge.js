import { useState } from 'react'
import { optimizeResume } from '../utils/api'

export function useResumeForge() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function forge({ resumeFile, pastedResume, jobDescription }) {
    if (!jobDescription?.trim()) {
      setError('Job description is required.')
      return null
    }
    if (!resumeFile && !pastedResume?.trim()) {
      setError('Please upload a resume file or paste your resume text.')
      return null
    }

    setLoading(true)
    setError(null)

    try {
      const data = await optimizeResume({ resumeFile, pastedResume, jobDescription })
      return data.data
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.message ||
        'Something went wrong. Please try again.'
      setError(msg)
      return null
    } finally {
      setLoading(false)
    }
  }

  return { loading, error, forge, setError }
}