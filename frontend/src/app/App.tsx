import { RouterProvider } from 'react-router/dom'
import { router } from '@/routes/router'

// Los providers globales (sesión, tema, etc.) van acá, envolviendo al router.
export function App() {
  return <RouterProvider router={router} />
}
