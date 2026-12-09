import { useState } from 'react'
import { findRoom } from '../data/rooms.ts'
import { getBookings, removeBooking } from '../lib/store.ts'

export default function MyBookings() {
  const [list, setList] = useState(getBookings())

  return (
    <div>
      <h2 style={{ fontFamily: "'LXGW WenKai TC', serif", fontSize: 34, margin: '0 0 18px' }}>我的預約</h2>
      {list.length === 0 && <p style={{ color: '#b3bbc5' }}>無資料</p>}
      {list.map((b) => (
        <div key={b.id} style={{ background: '#fff', padding: '12px 16px', marginBottom: 8, display: 'flex', justifyContent: 'space-between', borderLeft: '4px solid #6b4fb0' }}>
          <div style={{ fontSize: 14 }}>
            {findRoom(b.roomId)?.name}　<span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{b.date}　{b.slotId}</span>
          </div>
          <span
            onClick={() => {
              removeBooking(b.id)
              setList(getBookings())
            }}
            style={{ color: '#c8ced6', cursor: 'pointer', fontSize: 11 }}
          >
            ✕
          </span>
        </div>
      ))}
    </div>
  )
}
