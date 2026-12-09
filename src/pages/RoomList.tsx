import { useState } from 'react'
import { rooms } from '../data/rooms.ts'
import { go, today } from '../lib/router.ts'

export default function RoomList() {
  const [date, setDate] = useState(today())
  const [people, setPeople] = useState('0')

  const list = rooms.filter((r) => r.capacity >= Number(people))

  return (
    <div>
      <h2 style={{ fontSize: 22, marginBottom: 6 }}>討論室列表</h2>
      <div style={{ marginBottom: 18, fontSize: 13 }}>
        日期 <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <span style={{ marginLeft: 16 }}>人數</span>{' '}
        <select value={people} onChange={(e) => setPeople(e.target.value)}>
          <option value="0">全部</option>
          <option value="4">4 人以上</option>
          <option value="6">6 人以上</option>
          <option value="8">8 人以上</option>
        </select>
      </div>

      {list.map((room) => (
        <div className="card" key={room.id}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 'bold' }}>
                {room.name} <span style={{ color: '#bbb', fontSize: 12 }}>{room.id}</span>
              </div>
              <div style={{ color: '#aaa', fontSize: 12, marginTop: 4 }}>
                {room.floor}・{room.capacity} 人・{room.equipment.join('、')}
              </div>
            </div>
            <button className="btn-view" onClick={() => go(`/room/${room.id}?date=${date}`)}>
              查看
            </button>
          </div>
          <p style={{ color: '#999', fontSize: 12, lineHeight: 1.4 }}>規則：{room.rules}</p>
        </div>
      ))}
    </div>
  )
}
