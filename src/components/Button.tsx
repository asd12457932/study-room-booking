import type { ButtonHTMLAttributes } from 'react'
import './Button.css'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger'
  loading?: boolean
}

// 全站唯一的按鈕元件：variant 決定外觀，disabled / loading 是狀態
export default function Button({ variant = 'primary', loading = false, disabled, children, ...rest }: Props) {
  return (
    <button className={`btn btn-${variant}`} disabled={disabled || loading} aria-busy={loading} {...rest}>
      {loading ? '處理中…' : children}
    </button>
  )
}
