import { useState } from 'react'
import { bookedByOthers, findRoom } from '../data/rooms.ts'
import { myBookedSlots } from '../lib/store.ts'
import { go } from '../lib/router.ts'
import Button from '../components/Button.tsx'
import SlotPicker from '../components/SlotPicker.tsx'

export default function RoomDetail({ roomId, date }: { roomId: string; date: string }) {
  const room = findRoom(roomId)
  const [selected, setSelected] = useState('')

  if (!room) {
    return (
      <div className="empty">
        <p>找不到這間討論室，可能已經下架。</p>
        <a href="#/">回到討論室列表</a>
      </div>
    )
  }

  const mine = myBookedSlots(room.id, date)
  const taken = bookedByOthers(room.id, date)

  return (
    <div className="panel">
      <a href="#/" className="back-link">← 回到討論室列表</a>
      <h1 className="page-title">{room.name}</h1>
      <p className="muted">
        {room.floor}・最多 {room.capacity} 人・{room.equipment.join('、')}
      </p>

      <h2>{date} 可預約時段</h2>
      <p className="muted">選一個綠色的時段，再按「下一步」。灰色虛線代表已被預約。</p>
      <SlotPicker taken={taken} mine={mine} selected={selected} onSelect={setSelected} />

      <div className="actions">
        <Button disabled={!selected} onClick={() => go(`/book/${room.id}?date=${date}&slot=${selected}`)}>
          下一步：填寫資料
        </Button>
      </div>
      {!selected && <p className="muted">請先選擇時段</p>}

      <details className="rules">
        <summary>使用規則</summary>
        <p>{room.rules}</p>
      </details>
    </div>
  )
}
