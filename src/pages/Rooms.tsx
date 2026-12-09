import { useState } from 'react'
import { bookedByOthers, findRoom, rooms, slots } from '../data/rooms.ts'
import { myBookedSlots } from '../lib/store.ts'
import { go, today } from '../lib/router.ts'
import Button from '../components/Button.tsx'
import Icon from '../components/Icon.tsx'
import RoomCard from '../components/RoomCard.tsx'
import RoomIllustration from '../components/RoomIllustration.tsx'
import SlotPicker from '../components/SlotPicker.tsx'
import StatusBadge from '../components/StatusBadge.tsx'

export default function Rooms({ roomId, date: dateParam }: { roomId: string; date: string }) {
  const [date, setDate] = useState(dateParam || today())
  const [people, setPeople] = useState('0')
  const [selected, setSelected] = useState({ room: '', slot: '' })

  const list = rooms.filter((r) => r.capacity >= Number(people))
  const room = findRoom(roomId) ?? list[0] ?? rooms[0]
  const mine = myBookedSlots(room.id, date)
  const taken = bookedByOthers(room.id, date)
  const left = slots.length - mine.length - taken.length
  // 換房間或換日期時，之前選的時段就不算數
  const slot = selected.room === `${room.id}|${date}` ? selected.slot : ''

  return (
    <div className="rooms">
      <section aria-label="討論室清單">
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
          <p className="muted" style={{ margin: 0 }}>共 {list.length} 間符合條件</p>
        </div>
        <ul className="room-list">
          {list.map((r) => (
            <RoomCard
              key={r.id}
              room={r}
              total={slots.length}
              left={slots.length - bookedByOthers(r.id, date).length - myBookedSlots(r.id, date).length}
              selected={r.id === room.id}
              onSelect={() => go(`/room/${r.id}?date=${date}`)}
            />
          ))}
        </ul>
      </section>

      <section className="card detail" aria-labelledby="detail-title">
        <p className="detail-label">討論室詳情</p>
        <div className="detail-head">
          <h2 id="detail-title">{room.name}</h2>
          {left > 0 ? <StatusBadge tone="success">剩 {left} 個時段</StatusBadge> : <StatusBadge tone="danger">今日已滿</StatusBadge>}
        </div>
        <div className="detail-photo">
          <RoomIllustration room={room} index={rooms.indexOf(room)} />
        </div>
        <ul className="specs">
          <li><Icon name="floor" />{room.floor}</li>
          <li><Icon name="people" />最多 {room.capacity} 人</li>
          <li><Icon name="screen" />{room.equipment.join('、')}</li>
        </ul>
        <p style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>{room.desc}</p>

        <h3 className="section-title">{date} 的時段</h3>
        <SlotPicker taken={taken} mine={mine} selected={slot} onSelect={(s) => setSelected({ room: `${room.id}|${date}`, slot: s })} />

        <div className="actions">
          <Button disabled={!slot} onClick={() => go(`/book/${room.id}?date=${date}&slot=${slot}`)}>
            下一步：填寫資料
          </Button>
        </div>
        {!slot && <p className="muted">先選一個可預約的時段</p>}

        <h3 className="section-title">使用規則</h3>
        <p className="muted" style={{ margin: 0 }}>{room.rules}</p>
      </section>
    </div>
  )
}
