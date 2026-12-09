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
    page = <MyBookings />
  } else {
    page = <RoomList />
  }

  return (
    <>
      <div className="header">
        <b style={{ fontSize: 20 }}>LibRoom</b>
        <div>
          <a href="#/">討論室</a>
          <a href="#/my">我的預約</a>
        </div>
      </div>
      <div className="page">{page}</div>
    </>
  )
}
