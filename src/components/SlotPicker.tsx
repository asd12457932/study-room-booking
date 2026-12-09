import { slots } from '../data/rooms.ts'
import './SlotPicker.css'

type Props = { taken: string[]; mine: string[]; selected: string; onSelect: (slotId: string) => void }

const label = { available: '可預約', taken: '已被預約', mine: '你已預約', selected: '已選擇' }

// 時段選擇：時間＋狀態文字，被預約的時段不能點
export default function SlotPicker({ taken, mine, selected, onSelect }: Props) {
  return (
    <div className="slot-grid" role="radiogroup" aria-label="選擇時段">
      {slots.map((s) => {
        const status = mine.includes(s.id) ? 'mine' : taken.includes(s.id) ? 'taken' : selected === s.id ? 'selected' : 'available'
        return (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={selected === s.id}
            disabled={status === 'taken' || status === 'mine'}
            className={`slot slot-${status}`}
            onClick={() => onSelect(s.id)}
          >
            <span className="slot-time">{s.start}–{s.end}</span>
            <span className="slot-status">{label[status]}</span>
          </button>
        )
      })}
    </div>
  )
}
