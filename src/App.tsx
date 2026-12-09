import { useRoute } from './lib/router.ts'
import Rooms from './pages/Rooms.tsx'
import BookingForm from './pages/BookingForm.tsx'
import MyBookings from './pages/MyBookings.tsx'
import Icon from './components/Icon.tsx'

export default function App() {
  const { path, params } = useRoute()

  let page
  let title = '討論室'
  if (path.startsWith('/book/')) {
    title = '預約'
    page = <BookingForm roomId={path.split('/')[2]} date={params.get('date') ?? ''} slotId={params.get('slot') ?? ''} />
  } else if (path === '/my') {
    title = '我的預約'
    page = <MyBookings />
  } else {
    page = <Rooms roomId={path.startsWith('/room/') ? path.split('/')[2] : ''} date={params.get('date') ?? ''} />
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <a href="#/" className="logo">
          <span className="logo-mark">L</span>LibRoom
        </a>
        <a href="#/" className={`side-link${path !== '/my' ? ' active' : ''}`}>
          <Icon name="door" size={16} />討論室
        </a>
        <a href="#/my" className={`side-link${path === '/my' ? ' active' : ''}`}>
          <Icon name="calendar" size={16} />我的預約
        </a>
      </aside>
      <div className="main">
        <div className="topbar">
          <b style={{ fontSize: 20 }}>{title}</b>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
            <span style={{ width: 30, height: 30, borderRadius: '50%', background: '#cdd6e4', display: 'grid', placeItems: 'center', fontSize: 12 }}>王</span>
            <div style={{ lineHeight: 1.2 }}>
              <b>王小明</b>
              <div style={{ color: '#b0b6c0', fontSize: 11 }}>學生</div>
            </div>
          </div>
        </div>
        {page}
      </div>
    </div>
  )
}
