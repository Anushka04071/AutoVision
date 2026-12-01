const API = 'http://127.0.0.1:8000'

export async function getDetections() {
  const res = await fetch(`${API}/detections`, {
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error('Failed to load detections')
  }

  return res.json()
}