import type { ReactNode } from 'react'

type Props = {
  id: string
  label: string
  hint?: string
  error?: string
  children: ReactNode
}

// 表單欄位：標籤永遠看得到，提示寫在欄位下方，錯誤訊息貼在出錯的欄位旁
export default function Field({ id, label, hint, error, children }: Props) {
  return (
    <div className={`field${error ? ' field-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <p className="field-hint" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="field-message" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  )
}
