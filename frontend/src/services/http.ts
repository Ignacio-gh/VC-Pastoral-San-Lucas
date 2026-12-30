import { env } from '@/config/env'

// Cliente HTTP base. Los servicios de cada módulo se apoyan en esta función.
export async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers)
  if (typeof init?.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const response = await fetch(`${env.apiUrl}${path}`, { ...init, headers })
  if (!response.ok) {
    throw new Error(`Error ${response.status} al llamar a ${path}`)
  }
  if (response.status === 204) {
    return undefined as T
  }
  return (await response.json()) as T
}
