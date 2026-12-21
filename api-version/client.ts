// The React side of the usual way: types plus a hand-written fetch client.
export interface Topic { id: number; title: string; status: string }

const BASE = 'http://localhost:8000'

export async function getStatus(): Promise<string> {
  const r = await fetch(`${BASE}/status`)
  return (await r.json()).message
}

export async function listTopics(): Promise<Topic[]> {
  const r = await fetch(`${BASE}/topics`)
  return r.json()
}

export async function saveDraft(filename: string, content: string): Promise<string> {
  const r = await fetch(`${BASE}/drafts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename, content }),
  })
  if (!r.ok) throw new Error((await r.json()).detail)
  return (await r.json()).message
}
