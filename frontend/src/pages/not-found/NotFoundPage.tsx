import { Link } from 'react-router'
import { paths } from '@/routes/paths'

export function NotFoundPage() {
  return (
    <>
      <h1>Página no encontrada</h1>
      <Link to={paths.home}>Volver al inicio</Link>
    </>
  )
}
