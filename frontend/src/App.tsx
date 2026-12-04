import { useEffect, useState } from 'react'

export default function App() {
  const [status, setStatus] = useState('checking...')

  useEffect(() => {
    fetch('/api/health')
    .then((r) => r.json())
    .then((d) => setStatus(d.status))
    .catch(() => setStatus('backend down'))
  }, [])

  return (
    <main>
      <h1>Santa's Workshop</h1>
      <p>{status}</p>
    </main>
  )
}