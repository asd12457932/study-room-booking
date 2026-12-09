import type { Room } from '../data/rooms.ts'
import Button from './Button.tsx'
import { go } from '../lib/router.ts'

export default function RoomCard({ room, date }: { room: Room; date: string }) {
  return (
    <article className="room-card">
      <h2 className="room-card-title">{room.name}</h2>
      <p className="room-card-meta">
        {room.floor}・最多 {room.capacity} 人
      </p>
      <ul className="tag-list" aria-label="設備">
        {room.equipment.map((e) => (
          <li key={e} className="tag">{e}</li>
        ))}
      </ul>
      <Button variant="secondary" onClick={() => go(`/room/${room.id}?date=${date}`)}>
        查看時段
      </Button>
    </article>
  )
}
