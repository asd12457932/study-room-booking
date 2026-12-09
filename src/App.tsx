import { useRoute } from './lib/router.ts'
import Rooms from './pages/Rooms.tsx'
import BookingForm from './pages/BookingForm.tsx'
import MyBookings from './pages/MyBookings.tsx'
import Icon from './components/Icon.tsx'

export default function App() {
  const { path, params } = useRoute()
  const isMy = path === '/my'

  let page
  let title = '預約討論室'
  if (path.startsWith('/book/')) {
    title = '填寫預約資料'
    page = <BookingForm roomId={path.split('/')[2]} date={params.get('date') ?? ''} slotId={params.get('slot') ?? ''} />
  } else if (isMy) {
    title = '我的預約'
    page = <MyBookings newId={params.get('new') ?? ''} />
  } else {
    const roomId = path.startsWith('/room/') ? path.split('/')[2] : ''
    page = <Rooms roomId={roomId} date={params.get('date') ?? ''} />
  }

  return (
    <div className="app">
      <header className="sidebar">
        <a href="#/" className="logo">
          <span className="logo-mark" aria-hidden="true">L</span>LibRoom
        </a>
        <nav className="side-nav" aria-label="主選單">
          <a href="#/" className="side-link" aria-current={!isMy ? 'page' : undefined}>
            <Icon name="door" />討論室
          </a>
          <a href="#/my" className="side-link" aria-current={isMy ? 'page' : undefined}>
            <Icon name="calendar" />我的預約
          </a>
        </nav>
      </header>
      <main className="main">
        <div className="topbar">
          <h1>{title}</h1>
          <div className="user">
            <span className="avatar" aria-hidden="true">王</span>
            <span>
              <strong>王小明</strong>
              <br />
              <span className="muted">學生</span>
            </span>
          </div>
        </div>
        {page}
      </main>
    </div>
  )
}
