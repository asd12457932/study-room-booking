import { useRoute } from './lib/router.ts'
import RoomList from './pages/RoomList.tsx'
import RoomDetail from './pages/RoomDetail.tsx'
import BookingForm from './pages/BookingForm.tsx'
import MyBookings from './pages/MyBookings.tsx'

export default function App() {
  const { path, params } = useRoute()

  let page
  if (path.startsWith('/room/')) {
    page = <RoomDetail roomId={path.split('/')[2]} date={params.get('date') ?? ''} />
  } else if (path.startsWith('/book/')) {
    page = <BookingForm roomId={path.split('/')[2]} date={params.get('date') ?? ''} slotId={params.get('slot') ?? ''} />
  } else if (path === '/my') {
    page = <MyBookings newId={params.get('new') ?? ''} />
  } else {
    page = <RoomList />
  }

  const isMy = path === '/my'

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <a href="#/" className="header-logo">LibRoom</a>
          <nav aria-label="主選單">
            <a href="#/" aria-current={!isMy ? 'page' : undefined}>討論室</a>
            <a href="#/my" aria-current={isMy ? 'page' : undefined}>我的預約</a>
          </nav>
        </div>
      </header>
      <main className="container">{page}</main>
    </>
  )
}
