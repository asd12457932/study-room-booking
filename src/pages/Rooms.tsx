import { useState } from 'react'
import { bookedByOthers, findRoom, rooms, slots } from '../data/rooms.ts'
import { myBookedSlots } from '../lib/store.ts'
import { go, today } from '../lib/router.ts'
import Icon from '../components/Icon.tsx'
import RoomIllustration from '../components/RoomIllustration.tsx'

export default function Rooms({ roomId, date: dateParam }: { roomId: string; date: string }) {
  const [date, setDate] = useState(dateParam || today())
  const [people, setPeople] = useState('0')
  const [selected, setSelected] = useState('')

  const list = rooms.filter((r) => r.capacity >= Number(people))
  const room = findRoom(roomId) ?? list[0] ?? rooms[0]
  const roomIndex = rooms.indexOf(room)
  const taken = [...bookedByOthers(room.id, date), ...myBookedSlots(room.id, date)]

  return (
    <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
      {/* 左：清單 */}
      <div style={{ flex: '0 0 600px' }}>
        <div style={{ display: 'flex', gap: 14, marginBottom: 12, fontSize: 12, color: '#9aa1ad', alignItems: 'center' }}>
          日期 <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ border: '1px solid #e1e5eb', borderRadius: 6, padding: '5px 8px' }} />
          人數
          <select value={people} onChange={(e) => setPeople(e.target.value)} style={{ border: '1px solid #e1e5eb', borderRadius: 6, padding: '5px 8px' }}>
            <option value="0">全部</option>
            <option value="4">4 人以上</option>
            <option value="6">6 人以上</option>
            <option value="8">8 人以上</option>
          </select>
        </div>

        {list.map((r) => {
          const left = slots.length - bookedByOthers(r.id, date).length - myBookedSlots(r.id, date).length
          return (
            <div key={r.id} className="card" style={{ display: 'flex', gap: 16, padding: 12, marginBottom: 10 }}>
              <div style={{ width: 130, height: 98, borderRadius: 6, overflow: 'hidden', flex: 'none' }}>
                <RoomIllustration room={r} index={rooms.indexOf(r)} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <b style={{ fontSize: 17 }}>{r.name}</b>
                  <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 4, background: left > 0 ? '#e6f6ec' : '#fdeaea', color: left > 0 ? '#3fa66a' : '#e05656' }}>
                    {left > 0 ? 'Available' : 'Fully Booked'}
                  </span>
                </div>
                <div style={{ color: '#b0b6c0', fontSize: 11, margin: '4px 0', display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span>{r.floor}</span><span>{r.capacity} 人</span><span>{r.equipment.join('、')}</span>
                </div>
                <p style={{ color: '#a9afb9', fontSize: 11, lineHeight: 1.45, margin: '4px 0 8px' }}>{r.rules}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: '#b0b6c0' }}>Availability: {left}/{slots.length}</span>
                  <button className="btn-view" onClick={() => go(`/room/${r.id}?date=${date}`)}>
                    查看
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* 右：詳情 */}
      <div className="card" style={{ flex: 1, padding: 18 }}>
        <div style={{ fontSize: 12, color: '#9aa1ad', marginBottom: 10 }}>Room Detail</div>
        <div style={{ fontSize: 22, fontWeight: 800 }}>{room.name}</div>
        <div style={{ borderRadius: 8, overflow: 'hidden', height: 200, margin: '12px 0' }}>
          <RoomIllustration room={room} index={roomIndex} />
        </div>
        <div style={{ display: 'flex', gap: 14, color: '#a9afb9', fontSize: 11 }}>
          <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}><Icon name="floor" size={13} />{room.floor}</span>
          <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}><Icon name="people" size={13} />{room.capacity}</span>
          <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}><Icon name="screen" size={13} />{room.equipment.join(' / ')}</span>
        </div>

        <div style={{ fontWeight: 700, fontSize: 14, margin: '18px 0 6px' }}>{date} 時段</div>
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
                  background: selected === s.id ? '#bcd3f3' : isTaken ? '#eef3fa' : '#f1f5fb',
                  border: '1px solid #e3eaf4',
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
          style={{ marginTop: 18, background: '#f59e0b', color: '#fff', border: 0, padding: '11px 26px', fontSize: 14, fontWeight: 700 }}
        >
          預約這個時段
        </button>
      </div>
    </div>
  )
}
