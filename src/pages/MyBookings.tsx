import { useState } from 'react'
import { findRoom, findSlot, rooms } from '../data/rooms.ts'
import { getBookings, removeBooking, restoreBooking, type Booking } from '../lib/store.ts'
import Button from '../components/Button.tsx'
import RoomIllustration from '../components/RoomIllustration.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import Toast from '../components/Toast.tsx'
import './MyBookings.css'

export default function MyBookings({ newId }: { newId: string }) {
  const [list, setList] = useState(getBookings())
  const [removed, setRemoved] = useState<Booking | null>(null)
  const justBooked = list.find((b) => b.id === newId)

  function cancel(b: Booking) {
    removeBooking(b.id)
    setList(getBookings())
    setRemoved(b)
  }

  function undo() {
    if (!removed) return
    restoreBooking(removed)
    setList(getBookings())
    setRemoved(null)
  }

  return (
    <>
      {justBooked && (
        <p className="notice" role="status">
          <strong>預約成功。</strong>請在時段開始後 15 分鐘內到 {findRoom(justBooked.roomId)?.floor} 服務台報到。
        </p>
      )}

      {list.length === 0 ? (
        <div className="card empty">
          <p>目前沒有預約。</p>
          <a href="#/">去找一間討論室</a>
        </div>
      ) : (
        <ul className="booking-list">
          {list.map((b) => {
            const room = findRoom(b.roomId)
            const slot = findSlot(b.slotId)
            if (!room || !slot) return null
            return (
              <li key={b.id} className="card booking">
                <span className="booking-photo">
                  <RoomIllustration room={room} index={rooms.indexOf(room)} />
                </span>
                <span className="booking-body">
                  <span className="booking-title">
                    {room.name}
                    <StatusBadge tone={b.id === newId ? 'success' : 'primary'}>{b.id === newId ? '剛預約' : '已預約'}</StatusBadge>
                  </span>
                  <span className="muted">
                    {b.date}　{slot.start}–{slot.end}・{room.floor}・{b.people} 人
                  </span>
                </span>
                <Button variant="danger" onClick={() => cancel(b)} aria-label={`取消 ${room.name} ${b.date} ${slot.start} 的預約`}>
                  取消預約
                </Button>
              </li>
            )
          })}
        </ul>
      )}

      {removed && <Toast message="已取消預約" actionLabel="復原" onAction={undo} onClose={() => setRemoved(null)} />}
    </>
  )
}
