type Status = 'available' | 'taken' | 'mine' | 'selected'

const text: Record<Status, string> = {
  available: '可預約',
  taken: '已被預約',
  mine: '我的預約',
  selected: '已選擇',
}

// 狀態一律「顏色＋文字」一起出現，不只靠顏色分辨
export default function StatusBadge({ status }: { status: Status }) {
  return <span className={`badge badge-${status}`}>{text[status]}</span>
}
