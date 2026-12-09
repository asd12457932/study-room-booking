import type { Room } from '../data/rooms.ts'
import Button from './Button.tsx'
import { go } from '../lib/router.ts'

// 討論室卡片：左側書背標籤放房號，像在書架上找書
export default function RoomCard({ room, date }: { room: Room; date: string }) {
  return (
    <article className="room-card">
      <div className="room-card-spine" aria-hidden="true">{room.id}</div>
      <div className="room-card-body">
        <h2 className="room-card-title">{room.name}</h2>
        <p className="room-card-meta">
          <span className="mono">{room.floor}</span>・最多 {room.capacity} 人
        </p>
        <ul className="tag-list" aria-label="設備">
          {room.equipment.map((e) => (
            <li key={e} className="tag">{e}</li>
          ))}
        </ul>
        <Button variant="secondary" onClick={() => go(`/room/${room.id}?date=${date}`)}>
          查看時段
        </Button>
      </div>
    </article>
  )
}
