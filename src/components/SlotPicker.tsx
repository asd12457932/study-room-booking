import { slots } from '../data/rooms.ts'
import StatusBadge from './StatusBadge.tsx'

type Props = {
  taken: string[]
  mine: string[]
  selected: string
  onSelect: (slotId: string) => void
}

// 時段選擇：做成圖書館借書卡的格線，一列一個時段
export default function SlotPicker({ taken, mine, selected, onSelect }: Props) {
  return (
    <div className="due-card" role="radiogroup" aria-label="選擇時段">
      <div className="due-card-head" aria-hidden="true">
        <span>時段</span>
        <span>狀態</span>
      </div>
      {slots.map((s) => {
        const status = mine.includes(s.id) ? 'mine' : taken.includes(s.id) ? 'taken' : selected === s.id ? 'selected' : 'available'
        const disabled = status === 'taken' || status === 'mine'
        return (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={selected === s.id}
            disabled={disabled}
            className={`slot slot-${status}`}
            onClick={() => onSelect(s.id)}
          >
            <span className="slot-time">{s.start}–{s.end}</span>
            <StatusBadge status={status} />
          </button>
        )
      })}
    </div>
  )
}
