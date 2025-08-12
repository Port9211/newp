import React, { useEffect, useState } from 'react'

const options = [
  { id: 'room', title: 'Rooms', img: 'https://picsum.photos/seed/room/400/250' },
  { id: 'dining', title: 'Dining', img: 'https://picsum.photos/seed/dining/400/250' },
  { id: 'spa', title: 'Spa', img: 'https://picsum.photos/seed/spa/400/250' },
  { id: 'events', title: 'Events', img: 'https://picsum.photos/seed/events/400/250' }
]

export default function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('/api/health')
      .then(r => r.json())
      .then(j => setMessage(j.msg))
      .catch(() => setMessage('Backend unreachable'))
  }, [])

  const handleClick = async (opt) => {
    try {
      const res = await fetch(`/api/option/${opt.id}`)
      const data = await res.json()
      alert(`${opt.title}: ${data.description}`)
    } catch (e) {
      alert('Failed to fetch option details')
    }
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
      <h1>Welcome to The Sample Hotel</h1>
      <p>Backend status: {message}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        {options.map(opt => (
          <div key={opt.id} style={{ border: '1px solid #ddd', borderRadius: 8, overflow: 'hidden' }}>
            <img src={opt.img} alt={opt.title} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
            <div style={{ padding: 12 }}>
              <h3 style={{ margin: '6px 0' }}>{opt.title}</h3>
              <button onClick={() => handleClick(opt)} style={{ padding: '8px 12px', cursor: 'pointer' }}>
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}