export type Booking = {
  id: string
  roomId: string
  date: string
  slotId: string
  name: string
  studentId: string
  people: number
  purpose: string
}

const KEY = 'libroom-bookings'

// 第一次打開時，先放 3 筆之前的預約
function daysFromToday(n: number) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  const pad = (x: number) => String(x).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function sampleBookings(): Booking[] {
  const me = { name: '王小明', studentId: 'B11203045' }
  return [
    { ...me, id: 'sample-1', roomId: 'R202', date: daysFromToday(1), slotId: 'S2', people: 4, purpose: '期末報告討論' },
    { ...me, id: 'sample-2', roomId: 'R301', date: daysFromToday(3), slotId: 'S6', people: 5, purpose: '線上會議' },
    { ...me, id: 'sample-3', roomId: 'R201', date: daysFromToday(5), slotId: 'S4', people: 3, purpose: '讀書會' },
  ]
}

export function getBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw === null) {
      const samples = sampleBookings()
      localStorage.setItem(KEY, JSON.stringify(samples))
      return samples
    }
    return JSON.parse(raw) as Booking[]
  } catch {
    return []
  }
}

export function addBooking(b: Omit<Booking, 'id'>): Booking {
  const booking = { ...b, id: String(Date.now()) }
  localStorage.setItem(KEY, JSON.stringify([...getBookings(), booking]))
  return booking
}

export function removeBooking(id: string) {
  localStorage.setItem(KEY, JSON.stringify(getBookings().filter((b) => b.id !== id)))
}

export function restoreBooking(b: Booking) {
  localStorage.setItem(KEY, JSON.stringify([...getBookings(), b]))
}

export function myBookedSlots(roomId: string, date: string): string[] {
  return getBookings().filter((b) => b.roomId === roomId && b.date === date).map((b) => b.slotId)
}
