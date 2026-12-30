# Frontend

React + TypeScript + Vite + React Router. Requiere Node 22.22 o superior.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # chequeo de tipos y build de producción
```

## Estructura

```
src/
├── app/          # Componente raíz y providers globales
├── routes/       # Router y rutas de la app
├── layouts/      # Estructuras comunes (header, contenido)
├── pages/        # Una carpeta por pantalla
├── features/     # Lógica y componentes de cada módulo (auth, ...)
├── components/   # Componentes reutilizables (ui/)
├── services/     # Llamadas a la API
├── hooks/        # Hooks compartidos
├── types/        # Tipos compartidos
├── config/       # Variables de entorno
├── utils/        # Funciones auxiliares
├── assets/       # Imágenes, íconos
└── styles/       # Estilos globales
```

## Convenciones

- Importar con el alias `@/` en lugar de rutas relativas largas.
- Una pantalla nueva: carpeta en `pages/`, URL en `routes/paths.ts` y ruta en `routes/router.tsx`.
- Lo que usa un solo módulo vive en `features/<modulo>/`; lo compartido, en las carpetas generales.
