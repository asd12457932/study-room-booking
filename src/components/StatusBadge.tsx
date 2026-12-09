import Stamp from './Stamp.tsx'

type Status = 'available' | 'taken' | 'mine' | 'selected'

// 狀態一律「顏色＋文字」一起出現，不只靠顏色分辨；被預約的時段蓋上印章
export default function StatusBadge({ status }: { status: Status }) {
  if (status === 'taken') return <Stamp size="sm">已預約</Stamp>
  if (status === 'mine') return <Stamp size="sm">我的預約</Stamp>
  return <span className={`badge badge-${status}`}>{status === 'selected' ? '已選擇' : '可預約'}</span>
}
