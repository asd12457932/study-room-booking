import { today } from '../lib/router.ts'

export type Room = {
  id: string
  name: string
  floor: string
  capacity: number
  equipment: string[]
  desc: string
  rules: string
}

export const rooms: Room[] = [
  { id: 'R201', desc: '安靜的四人小間，靠窗，適合讀書會與報告討論。', name: '小討論室 A', floor: '2F', capacity: 4, equipment: ['白板'], rules: '每人每日限借 2 小時，請於預約時段開始後 15 分鐘內報到，逾時未報到將自動取消並記違規一次，累計三次停權兩週。室內禁止飲食，離開前請擦拭白板並關閉電源。' },
  { id: 'R202', desc: '四人小間，附 43 吋螢幕，可接筆電一起看簡報。', name: '小討論室 B', floor: '2F', capacity: 4, equipment: ['白板', '螢幕'], rules: '每人每日限借 2 小時，請於預約時段開始後 15 分鐘內報到，逾時未報到將自動取消並記違規一次，累計三次停權兩週。室內禁止飲食，離開前請擦拭白板並關閉電源。' },
  { id: 'R301', desc: '六人中型討論室，有視訊鏡頭，適合線上會議。', name: '中討論室', floor: '3F', capacity: 6, equipment: ['白板', '螢幕', '視訊鏡頭'], rules: '每人每日限借 2 小時，請於預約時段開始後 15 分鐘內報到，逾時未報到將自動取消並記違規一次，累計三次停權兩週。使用視訊鏡頭請向服務台借用遙控器。' },
  { id: 'R302', desc: '十人大間，投影機加麥克風，適合排練發表。', name: '大討論室', floor: '3F', capacity: 10, equipment: ['投影機', '白板', '麥克風'], rules: '需至少 5 人使用。每人每日限借 2 小時，請於預約時段開始後 15 分鐘內報到，逾時未報到將自動取消並記違規一次，累計三次停權兩週。' },
  { id: 'R401', desc: '八人多媒體室，附桌機與投影，適合影音剪輯。', name: '多媒體室', floor: '4F', capacity: 8, equipment: ['投影機', '電腦', '白板'], rules: '電腦僅供課業使用，請勿安裝軟體。每人每日限借 2 小時，請於預約時段開始後 15 分鐘內報到，逾時未報到將自動取消並記違規一次。' },
]

export const slots = [
  { id: 'S1', start: '09:00', end: '10:00' },
  { id: 'S2', start: '10:00', end: '11:00' },
  { id: 'S3', start: '11:00', end: '12:00' },
  { id: 'S4', start: '13:00', end: '14:00' },
  { id: 'S5', start: '14:00', end: '15:00' },
  { id: 'S6', start: '15:00', end: '16:00' },
  { id: 'S7', start: '16:00', end: '17:00' },
  { id: 'S8', start: '17:00', end: '18:00' },
]

export function findRoom(id: string) {
  return rooms.find((r) => r.id === id)
}

export function findSlot(id: string) {
  return slots.find((s) => s.id === id)
}

// 依日期與討論室產生固定的「已被別人預約」時段，讓每次打開看到的一樣（約一半的時段已被預約）
// 大討論室今天固定全部額滿
export function bookedByOthers(roomId: string, date: string): string[] {
  if (roomId === 'R302' && date === today()) return slots.map((s) => s.id)
  const seed = [...(roomId + date)].reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
  return slots.filter((_, i) => (seed * 31 + i * 17) % 7 < 4).map((s) => s.id)
}
