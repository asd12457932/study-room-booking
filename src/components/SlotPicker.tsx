import { slots } from '../data/rooms.ts'
import StatusBadge from './StatusBadge.tsx'

type Props = {
  taken: string[]
  mine: string[]
  selected: string
  onSelect: (slotId: string) => void
}

export default function SlotPicker({ taken, mine, selected, onSelect }: Props) {
  return (
    <div className="slot-grid" role="radiogroup" aria-label="選擇時段">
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
