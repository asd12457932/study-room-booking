import { useState } from 'react'
import { rooms } from '../data/rooms.ts'
import { go, today } from '../lib/router.ts'

export default function RoomList() {
  const [date, setDate] = useState(today())
  const [people, setPeople] = useState('0')

  const list = rooms.filter((r) => r.capacity >= Number(people))

  return (
    <div>
      <h2 style={{ fontFamily: "'LXGW WenKai TC', serif", fontSize: 34, margin: '0 0 4px', color: '#1c2430' }}>討論室列表</h2>
      <div style={{ margin: '14px 0 24px', fontSize: 12, color: '#9aa3ad' }}>
        日期 <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ border: 0, borderBottom: '1px solid #c3cad3', background: 'transparent' }} />
        <span style={{ marginLeft: 18 }}>人數</span>{' '}
        <select value={people} onChange={(e) => setPeople(e.target.value)} style={{ border: 0, borderBottom: '1px solid #c3cad3', background: 'transparent' }}>
          <option value="0">全部</option>
          <option value="4">4 人以上</option>
          <option value="6">6 人以上</option>
          <option value="8">8 人以上</option>
        </select>
      </div>

      {list.map((room) => (
        <div className="spine-card" key={room.id}>
          <div className="spine">{room.id}</div>
          <div style={{ flex: 1, padding: '16px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontFamily: "'LXGW WenKai TC', serif", fontSize: 22, fontWeight: 700 }}>{room.name}</div>
                <div style={{ color: '#b3bbc5', fontSize: 12, marginTop: 2 }}>
                  {room.floor}・{room.capacity} 人・{room.equipment.join('、')}
                </div>
              </div>
              <button className="btn-view" onClick={() => go(`/room/${room.id}?date=${date}`)}>
                查看
              </button>
            </div>
            <p style={{ color: '#a7b0ba', fontSize: 11, lineHeight: 1.5, margin: '10px 0 0' }}>規則：{room.rules}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
