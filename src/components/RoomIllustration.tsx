import type { Room } from '../data/rooms.ts'

// 用 SVG 畫出討論室示意圖：牆色依房間不同，椅子數＝容納人數，設備會出現在牆上
const walls = ['#dfe7f1', '#e7e1f0', '#dcebe4', '#f0e6dc', '#e1e6ea']

export default function RoomIllustration({ room, index }: { room: Room; index: number }) {
  const wall = walls[index % walls.length]
  const chairs = Math.min(room.capacity, 10)
  const top = Math.ceil(chairs / 2)
  const bottom = chairs - top
  const has = (e: string) => room.equipment.includes(e)
  const seat = (i: number, n: number, y: number) => {
    const x = 50 + ((i + 0.5) * 60) / n
    return <rect key={`${y}-${i}`} x={x - 4} y={y} width="8" height="6" rx="2" fill="#3b4656" />
  }
  return (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${room.name} 示意圖`} style={{ display: 'block', width: '100%', height: '100%' }}>
      <rect width="160" height="120" fill={wall} />
      <rect y="78" width="160" height="42" fill="#c9b79c" />
      <rect y="78" width="160" height="3" fill="#b39f82" />
      {/* 窗戶 */}
      <rect x="116" y="14" width="32" height="40" fill="#f7fbff" stroke="#fff" strokeWidth="3" />
      <line x1="132" y1="14" x2="132" y2="54" stroke="#fff" strokeWidth="2" />
      {/* 白板／螢幕／投影 */}
      {has('白板') && <rect x="14" y="18" width="40" height="26" fill="#fff" stroke="#9aa5b1" strokeWidth="1.5" />}
      {has('螢幕') && <rect x="62" y="20" width="34" height="20" rx="1" fill="#1f2933" />}
      {has('投影機') && <rect x="60" y="12" width="44" height="34" fill="#f4f6f8" stroke="#c3cad3" />}
      {has('電腦') && <rect x="96" y="66" width="12" height="9" fill="#1f2933" />}
      {/* 桌子與椅子 */}
      {Array.from({ length: top }, (_, i) => seat(i, top, 72))}
      <rect x="44" y="80" width="72" height="16" rx="3" fill="#8a6f4e" />
      <rect x="44" y="80" width="72" height="4" rx="2" fill="#a2865f" />
      {Array.from({ length: bottom }, (_, i) => seat(i, bottom, 99))}
    </svg>
  )
}
