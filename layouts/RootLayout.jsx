import { Outlet } from 'react-router-dom'
import { ScrollToTop } from '@/components/routing/ScrollToTop'

export default function RootLayout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  )
}
