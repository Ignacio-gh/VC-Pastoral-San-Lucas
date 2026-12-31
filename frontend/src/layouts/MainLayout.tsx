import { NavLink, Outlet } from 'react-router'
import { paths } from '@/routes/paths'

export function MainLayout() {
  return (
    <>
      <header className="header">
        <strong>Pastoral San Lucas</strong>
        <nav>
          <NavLink to={paths.home}>Inicio</NavLink>
          <NavLink to={paths.login}>Ingresar</NavLink>
        </nav>
      </header>
      <main className="content">
        <Outlet />
      </main>
    </>
  )
}
