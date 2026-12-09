import Button from './Button.tsx'
import './Toast.css'

type Props = { message: string; actionLabel?: string; onAction?: () => void; onClose: () => void }

// 操作結果的回饋；可附「復原」之類的動作
export default function Toast({ message, actionLabel, onAction, onClose }: Props) {
  return (
    <div className="toast" role="status">
      <span>{message}</span>
      <span className="toast-actions">
        {actionLabel && onAction && <Button variant="secondary" onClick={onAction}>{actionLabel}</Button>}
        <button type="button" className="toast-close" aria-label="關閉訊息" onClick={onClose}>✕</button>
      </span>
    </div>
  )
}
