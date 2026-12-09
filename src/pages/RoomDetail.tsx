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
    <div style={{ background: '#fff', padding: '26px 32px', borderTop: '6px solid #f2c94c' }}>
      <a href="#/" style={{ fontSize: 11, color: '#9aa3ad' }}>&lt; back</a>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", color: '#5b3fa0', fontSize: 13, marginTop: 14 }}>{room.id}</div>
      <h1 style={{ fontFamily: "'LXGW WenKai TC', serif", fontSize: 40, margin: '2px 0 6px' }}>{room.name}</h1>
      <div style={{ color: '#b3bbc5', fontSize: 12 }}>
        {room.floor} | 可容納 {room.capacity} 人 | {room.equipment.join(' / ')}
      </div>

      <h3 style={{ marginTop: 30, fontSize: 14, fontWeight: 500, color: '#5a6675' }}>{date} 的時段</h3>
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
                background: selected === s.id ? '#cfc4ea' : isTaken ? '#eceaf4' : '#efedf7',
                border: '1px solid #e0dcef',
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
        style={{ marginTop: 26, background: '#f2c94c', color: '#1c2430', border: '2px solid #1c2430', padding: '12px 30px', fontSize: 15, fontWeight: 700 }}
      >
        預約這個時段
      </button>
    </div>
  )
}
