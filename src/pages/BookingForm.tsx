import { useState } from 'react'
import { addBooking } from '../lib/store.ts'
import { go } from '../lib/router.ts'

export default function BookingForm({ roomId, date, slotId }: { roomId: string; date: string; slotId: string }) {
  const [name, setName] = useState('')
  const [studentId, setStudentId] = useState('')
  const [people, setPeople] = useState('')
  const [purpose, setPurpose] = useState('')
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')

  function submit() {
    if (!/^[A-Za-z]\d{8}$/.test(studentId) || !name || !agree) {
      setError('Error: invalid input (code 422)')
      return
    }
    addBooking({ roomId, date, slotId, name, studentId, people: Number(people), purpose })
    go('/my')
  }

  const label = { display: 'block', fontSize: 11, color: '#b0b6c0', marginTop: 14 }
  const input = { width: 340, padding: '8px 10px', border: '1px solid #e8ebf0', borderRadius: 6, fontSize: 13 }

  return (
    <div className="card" style={{ padding: '24px 28px', width: 640 }}>
      {error && (
        <div style={{ background: '#fdeaea', color: '#c93c3c', fontSize: 13, fontWeight: 600, padding: '10px 14px', borderRadius: 6, marginBottom: 14 }}>
          {error}
        </div>
      )}
      <div style={{ fontSize: 18, fontWeight: 800 }}>填寫預約資料</div>

      <label style={label}>姓名</label>
      <input style={input} value={name} onChange={(e) => setName(e.target.value)} />

      <label style={label}>學號</label>
      <input style={input} placeholder="學號" value={studentId} onChange={(e) => setStudentId(e.target.value)} />

      <label style={label}>人數</label>
      <input style={input} type="number" value={people} onChange={(e) => setPeople(e.target.value)} />

      <label style={label}>用途</label>
      <textarea style={{ ...input, height: 60 }} value={purpose} onChange={(e) => setPurpose(e.target.value)} />

      <div style={{ marginTop: 14, fontSize: 11, color: '#9aa1ad' }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> 我同意使用規則
      </div>

      <button
        onClick={submit}
        style={{ marginTop: 20, background: '#a3a9b3', color: '#fff', border: 0, borderRadius: 3, padding: '7px 16px', fontSize: 12 }}
      >
        送出
      </button>
    </div>
  )
}
