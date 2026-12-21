import { useEffect, useState } from 'react'
import { GraftConfig, TopicService } from 'graft-client'

// Point the Graft at the Gateway. This is the only "connection code" on the React side.
GraftConfig.host = 'ws://localhost:8080/ws'
const service = new TopicService()

interface Topic { id: number; title: string; status: string }

export default function App() {
  const [status, setStatus] = useState('...')
  const [topics, setTopics] = useState<Topic[]>([])
  const [filename, setFilename] = useState('my-draft.md')
  const [result, setResult] = useState('')

  useEffect(() => {
    service.getStatus().then(setStatus)
    service.listTopics().then((raw) => setTopics(JSON.parse(raw)))
  }, [])

  async function save() {
    try {
      setResult(await service.saveDraft(filename, '# Draft\n\nWritten from React.'))
    } catch (e) {
      setResult(`Python said no: ${(e as Error).message}`)
    }
  }

  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 520, margin: '40px auto' }}>
      <h1>Topic queue</h1>
      <p><b>Status from Python:</b> {status}</p>
      <ul>
        {topics.map((t) => <li key={t.id}>{t.title} <i>({t.status})</i></li>)}
      </ul>
      <h2>Save a draft</h2>
      <input value={filename} onChange={(e) => setFilename(e.target.value)} />
      <button onClick={save}>Save</button>
      <p>{result}</p>
    </main>
  )
}
