import { useState } from 'react'
import { bookedByOthers, findRoom, slots } from '../data/rooms.ts'
import { myBookedSlots } from '../lib/store.ts'
import { go } from '../lib/router.ts'

export default function RoomDetail({ roomId, date }: { roomId: string; date: string }) {
  const room = findRoom(roomId)
  const [selected, setSelected] = useState('')
  if (!room) return <p>找不到</p>

  const taken = [...bookedByOthers(room.id, date), ...myBookedSlots(room.id, date)]

  return (
    <div style={{ background: '#fff', padding: 24 }}>
      <a href="#/" style={{ fontSize: 12 }}>&lt; back</a>
      <h1 style={{ fontSize: 26, color: '#2b4a8b' }}>{room.name}</h1>
      <div style={{ color: '#aaa', fontSize: 12 }}>
        {room.floor} | 可容納 {room.capacity} 人 | {room.equipment.join(' / ')}
      </div>

      <h3 style={{ marginTop: 28, fontSize: 15 }}>{date} 的時段</h3>
      <div>
        {slots.map((s) => {
          const isTaken = taken.includes(s.id)
          return (
            <div
              key={s.id}
              className="slot"
              onClick={() => {
                if (!isTaken) setSelected(s.id)
              }}
              style={{
                background: selected === s.id ? '#9fd4a3' : isTaken ? '#edf7ee' : '#e8f5e9',
                border: '1px solid #cfe8d1',
              }}
            >
              {s.id}
            </div>
          )
        })}
      </div>

      <button
        onClick={() => {
          if (selected) go(`/book/${room.id}?date=${date}&slot=${selected}`)
        }}
        style={{ marginTop: 24, background: '#22a06b', color: '#fff', border: 0, padding: '12px 30px', fontSize: 15 }}
      >
        預約這個時段
      </button>
    </div>
  )
}
