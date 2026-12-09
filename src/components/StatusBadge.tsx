import './StatusBadge.css'

type Tone = 'success' | 'danger' | 'neutral' | 'primary'

// 狀態標籤：一律「顏色＋文字」，不只靠顏色分辨
export default function StatusBadge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={`status status-${tone}`}>{children}</span>
}
