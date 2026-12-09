import { useState } from 'react'
import { findRoom, rooms } from '../data/rooms.ts'
import { getBookings, removeBooking } from '../lib/store.ts'
import RoomIllustration from '../components/RoomIllustration.tsx'

export default function MyBookings() {
  const [list, setList] = useState(getBookings())

  return (
    <div className="card" style={{ padding: 18 }}>
      {list.length === 0 && <p style={{ color: '#c2c7cf', fontSize: 13 }}>無資料</p>}
      {list.map((b) => {
        const room = findRoom(b.roomId)
        return (
          <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 0', borderBottom: '1px solid #f0f2f5' }}>
            <div style={{ width: 64, height: 48, borderRadius: 4, overflow: 'hidden' }}>
              {room && <RoomIllustration room={room} index={rooms.indexOf(room)} />}
            </div>
            <div style={{ flex: 1, fontSize: 14 }}>
              <b>{room?.name}</b>
              <div style={{ fontSize: 11, color: '#b0b6c0' }}>{b.date}　{b.slotId}</div>
            </div>
            <span
              onClick={() => {
                removeBooking(b.id)
                setList(getBookings())
              }}
              style={{ color: '#d0d4da', cursor: 'pointer', fontSize: 11 }}
            >
              ✕
            </span>
          </div>
        )
      })}
    </div>
  )
}
