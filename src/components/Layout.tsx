import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

export function Layout() {
  const { pathname } = useLocation()
  const flush = pathname === '/'

  return (
    <>
      <Header />
      <main className={flush ? 'site-main--flush' : 'site-main'}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
