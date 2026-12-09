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

  const label = { display: 'block', fontSize: 11, color: '#a7b0ba', marginTop: 16 }
  const input = { width: 320, padding: '6px 2px', border: 0, borderBottom: '1px solid #c3cad3', background: 'transparent', fontSize: 14 }

  return (
    <div style={{ background: '#f7f8fa', padding: '30px 36px', border: '1px solid #dde2e8' }}>
      {error && <div style={{ color: '#d0453a', fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>{error}</div>}
      <h2 style={{ fontFamily: "'LXGW WenKai TC', serif", fontSize: 28, margin: '6px 0 0' }}>填寫預約資料</h2>

      <label style={label}>姓名</label>
      <input style={input} value={name} onChange={(e) => setName(e.target.value)} />

      <label style={label}>學號</label>
      <input style={input} placeholder="學號" value={studentId} onChange={(e) => setStudentId(e.target.value)} />

      <label style={label}>人數</label>
      <input style={input} type="number" value={people} onChange={(e) => setPeople(e.target.value)} />

      <label style={label}>用途</label>
      <textarea style={{ ...input, height: 56 }} value={purpose} onChange={(e) => setPurpose(e.target.value)} />

      <div style={{ marginTop: 16, fontSize: 11, color: '#8a94a1' }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> 我同意使用規則
      </div>

      <button
        onClick={submit}
        style={{ marginTop: 22, background: '#9aa3ad', color: '#fff', border: 0, borderRadius: 2, padding: '7px 16px', fontSize: 13 }}
      >
        送出
      </button>
    </div>
  )
}
