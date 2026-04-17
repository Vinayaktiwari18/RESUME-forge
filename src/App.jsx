import { useState } from 'react'
import Home from './pages/Home'
import Result from './pages/Result'

export default function App() {
  const [page, setPage] = useState('home')
  const [result, setResult] = useState(null)

  function handleResult(data) {
    setResult(data)
    setPage('result')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleReset() {
    setResult(null)
    setPage('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (page === 'result' && result) {
    return <Result result={result} onReset={handleReset} />
  }

  return <Home onResult={handleResult} />
}