import './Stamp.css'

// 圖書館到期章：本站的招牌元素，用來標示「已預約」這類確定的狀態
export default function Stamp({ children, size = 'md', animate = false }: { children: React.ReactNode; size?: 'sm' | 'md'; animate?: boolean }) {
  return <span className={`stamp stamp-${size}${animate ? ' stamp-animate' : ''}`}>{children}</span>
}
