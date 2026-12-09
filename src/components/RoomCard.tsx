import type { Room } from '../data/rooms.ts'
import { rooms } from '../data/rooms.ts'
import Icon from './Icon.tsx'
import RoomIllustration from './RoomIllustration.tsx'
import StatusBadge from './StatusBadge.tsx'
import './RoomCard.css'

type Props = { room: Room; left: number; total: number; selected: boolean; onSelect: () => void }

// 清單中的一間討論室：整張卡都可以點，選中的會有藍色外框
export default function RoomCard({ room, left, total, selected, onSelect }: Props) {
  return (
    <li>
      <button type="button" className={`room-card${selected ? ' is-selected' : ''}`} aria-pressed={selected} onClick={onSelect}>
        <span className="room-card-photo">
          <RoomIllustration room={room} index={rooms.indexOf(room)} />
        </span>
        <span className="room-card-body">
          <span className="room-card-head">
            <span className="room-card-title">{room.name}</span>
            {left > 0 ? <StatusBadge tone="success">可預約</StatusBadge> : <StatusBadge tone="danger">今日已滿</StatusBadge>}
          </span>
          <span className="room-card-specs">
            <span><Icon name="floor" size={15} />{room.floor}</span>
            <span><Icon name="people" size={15} />最多 {room.capacity} 人</span>
            <span><Icon name="screen" size={15} />{room.equipment.join('、')}</span>
          </span>
          <span className="room-card-desc">{room.desc}</span>
          <span className="room-card-foot">
            剩 <strong>{left}</strong> / {total} 個時段
          </span>
        </span>
      </button>
    </li>
  )
}
