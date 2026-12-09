import { useState } from 'react'
import { findRoom, findSlot } from '../data/rooms.ts'
import { getBookings, removeBooking, restoreBooking, type Booking } from '../lib/store.ts'
import Button from '../components/Button.tsx'
import Stamp from '../components/Stamp.tsx'
import Toast from '../components/Toast.tsx'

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
      <h1 className="page-title">我的預約</h1>
      {justBooked && (
        <div className="confirm" role="status">
          <Stamp animate>預約成功</Stamp>
          <p>
            <strong>{findRoom(justBooked.roomId)?.name}</strong>
            <br />
            請在時段開始後 15 分鐘內到 {findRoom(justBooked.roomId)?.floor} 服務台報到。
          </p>
        </div>
      )}

      {list.length === 0 ? (
        <div className="empty panel">
          <p>目前沒有預約。</p>
          <a href="#/">去找一間討論室</a>
        </div>
      ) : (
        list.map((b) => {
          const room = findRoom(b.roomId)
          const slot = findSlot(b.slotId)
          const [, m, d] = b.date.split('-')
          return (
            <article key={b.id} className="slip">
              <div className="slip-date" aria-hidden="true">
                {m} 月<b>{d}</b>
              </div>
              <div>
                <h2>{room?.name}</h2>
                <p className="muted">
                  <span className="mono">{b.date}　{slot?.start}–{slot?.end}</span>・{room?.floor}・{b.people} 人
                </p>
              </div>
              <Button variant="danger" onClick={() => cancel(b)} aria-label={`取消 ${room?.name} ${b.date} ${slot?.start} 的預約`}>
                取消預約
              </Button>
            </article>
          )
        })
      )}

      {removed && (
        <Toast message="已取消預約" actionLabel="復原" onAction={undo} onClose={() => setRemoved(null)} />
      )}
    </>
  )
}
