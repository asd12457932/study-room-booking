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

export function getBookings(): Booking[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as Booking[]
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
