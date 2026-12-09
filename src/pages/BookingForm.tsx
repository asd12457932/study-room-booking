import { useState } from 'react'
import { findRoom, findSlot, rooms } from '../data/rooms.ts'
import RoomIllustration from '../components/RoomIllustration.tsx'
import { addBooking } from '../lib/store.ts'
import { go } from '../lib/router.ts'
import Button from '../components/Button.tsx'
import Field from '../components/Field.tsx'

type Errors = Partial<Record<'name' | 'studentId' | 'people' | 'agree', string>>

export default function BookingForm({ roomId, date, slotId }: { roomId: string; date: string; slotId: string }) {
  const room = findRoom(roomId)
  const slot = findSlot(slotId)
  const [name, setName] = useState('')
  const [studentId, setStudentId] = useState('')
  const [people, setPeople] = useState('')
  const [purpose, setPurpose] = useState('')
  const [agree, setAgree] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [saving, setSaving] = useState(false)

  if (!room || !slot) {
    return (
      <div className="empty">
        <p>預約資訊不完整，請重新選擇討論室與時段。</p>
        <a href="#/">回到討論室列表</a>
      </div>
    )
  }

  function validate(): Errors {
    const e: Errors = {}
    if (!name.trim()) e.name = '請填寫姓名'
    if (!/^[A-Za-z]\d{8}$/.test(studentId)) e.studentId = '學號格式不對，應為 1 個英文字母加 8 位數字，例如 A11012345'
    const n = Number(people)
    if (!Number.isInteger(n) || n < 1 || n > room!.capacity) e.people = `人數要在 1 到 ${room!.capacity} 人之間`
    if (!agree) e.agree = '請勾選同意使用規則'
    return e
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setSaving(true)
    setTimeout(() => {
      const b = addBooking({ roomId, date, slotId, name, studentId, people: Number(people), purpose })
      go(`/my?new=${b.id}`)
    }, 600)
  }

  return (
    <div className="form-layout">
      <form className="card form-card" onSubmit={submit} noValidate>
        <a href={`#/room/${room.id}?date=${date}`} className="back-link">← 回上一步重新選時段</a>
        <h2>預約人資料</h2>
        <Field id="name" label="姓名" error={errors.name}>
          <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field id="studentId" label="學號" hint="1 個英文字母加 8 位數字，例如 A11012345" error={errors.studentId}>
          <input id="studentId" value={studentId} onChange={(e) => setStudentId(e.target.value)} />
        </Field>
        <Field id="people" label="使用人數" hint={`這間最多 ${room.capacity} 人`} error={errors.people}>
          <input id="people" type="number" inputMode="numeric" min={1} max={room.capacity} value={people} onChange={(e) => setPeople(e.target.value)} />
        </Field>
        <Field id="purpose" label="用途（選填）">
          <textarea id="purpose" rows={3} value={purpose} onChange={(e) => setPurpose(e.target.value)} />
        </Field>
        <Field id="agree" label="使用規則" error={errors.agree}>
          <label className="checkbox">
            <input id="agree" type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            我已閱讀並同意使用規則（逾時 15 分鐘未報到會自動取消）
          </label>
        </Field>
        <div className="actions">
          <Button type="submit" loading={saving}>確認預約</Button>
          <Button type="button" variant="secondary" onClick={() => go(`/room/${room.id}?date=${date}`)}>
            取消
          </Button>
        </div>
      </form>

      <aside className="card summary-card" aria-label="預約內容">
        <div className="detail-photo">
          <RoomIllustration room={room} index={rooms.indexOf(room)} />
        </div>
        <dl>
          <dt>討論室</dt>
          <dd>{room.name}（{room.floor}）</dd>
          <dt>日期</dt>
          <dd>{date}</dd>
          <dt>時段</dt>
          <dd>{slot.start}–{slot.end}</dd>
          <dt>容納</dt>
          <dd>最多 {room.capacity} 人</dd>
        </dl>
      </aside>
    </div>
  )
}
