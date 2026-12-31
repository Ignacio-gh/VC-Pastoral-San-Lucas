// Las variables de entorno se leen solo acá.
export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? 'http://localhost:8000',
}
