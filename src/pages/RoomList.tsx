import { useState } from 'react'
import { rooms } from '../data/rooms.ts'
import { today } from '../lib/router.ts'
import RoomCard from '../components/RoomCard.tsx'

export default function RoomList() {
  const [date, setDate] = useState(today())
  const [people, setPeople] = useState('0')

  const list = rooms.filter((r) => r.capacity >= Number(people))

  return (
    <>
      <p className="eyebrow">圖書館 2F–4F・5 間討論室</p>
      <h1 className="page-title">找一間討論室</h1>
      <div className="filters">
        <label>
          使用日期
          <input type="date" value={date} min={today()} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          使用人數
          <select value={people} onChange={(e) => setPeople(e.target.value)}>
            <option value="0">不限</option>
            <option value="4">4 人以上</option>
            <option value="6">6 人以上</option>
            <option value="8">8 人以上</option>
          </select>
        </label>
      </div>

      <p className="muted">共 {list.length} 間符合條件</p>
      <div className="grid">
        {list.map((room) => (
          <RoomCard key={room.id} room={room} date={date} />
        ))}
      </div>
    </>
  )
}
