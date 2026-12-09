import { useState } from 'react'
import { findRoom } from '../data/rooms.ts'
import { getBookings, removeBooking } from '../lib/store.ts'

export default function MyBookings() {
  const [list, setList] = useState(getBookings())

  return (
    <div>
      <h2 style={{ fontSize: 22 }}>我的預約</h2>
      {list.length === 0 && <p style={{ color: '#bbb' }}>無資料</p>}
      {list.map((b) => (
        <div key={b.id} style={{ background: '#fff', padding: 12, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 14 }}>
            {findRoom(b.roomId)?.name}　{b.date}　{b.slotId}
          </div>
          <span
            onClick={() => {
              removeBooking(b.id)
              setList(getBookings())
            }}
            style={{ color: '#ccc', cursor: 'pointer', fontSize: 12 }}
          >
            ✕
          </span>
        </div>
      ))}
    </div>
  )
}
