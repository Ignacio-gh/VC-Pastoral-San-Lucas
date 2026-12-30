<div align="center">

# Plataforma Pastoral San Lucas

**Proyecto del equipo Vice Coders (UADE) para una competencia de desarrollo de software**

![Estado](https://img.shields.io/badge/estado-en%20planificaci%C3%B3n-yellow)
![Frontend](https://img.shields.io/badge/frontend-React%20%2B%20TypeScript-3178C6?logo=react&logoColor=white)
![Entrega](https://img.shields.io/badge/presentaci%C3%B3n-febrero%202027-6f42c1)

</div>

---

## Sobre el proyecto

Plataforma web para **Pastoral San Lucas**. El criterio principal es priorizar la **funcionalidad** por sobre el diseño visual.

> Los requerimientos funcionales se van a documentar en `docs/`.

## Stack

| Capa | Tecnología | Estado |
|---|---|---|
| Frontend | React + TypeScript | Definido (obligatorio) |
| Backend | Python (FastAPI / AWS Lambda) o Next.js (Cloudflare Workers) | En evaluación |
| Base de datos | Relacional, con Supabase como propuesta. Región São Paulo | En evaluación |
| Autenticación | Verificación de correo; posible ingreso con cuentas institucionales, Google u Outlook | Propuesta |
| Almacenamiento | Supabase o AWS S3 | En evaluación |

## Estructura del repositorio

Monorepo: todo el proyecto vive en un solo lugar.

```
.
├── frontend/    # Aplicación web (React + TypeScript)
├── backend/     # API y servicios
├── docs/        # Requerimientos y decisiones
└── README.md
```

## Equipo

| Integrante | Área |
|---|---|
| Sebastian Zafra | Backend e infraestructura |
| Marcos Muñoz | Backend e infraestructura |
| Nicholas Inchauspe | Frontend |
| Ignacio Almanza | Frontend |
| Dylan Inzua | Desarrollo |

## Flujo de trabajo

| Rama | Uso |
|---|---|
| `main` | Versión estable, siempre lista para mostrar. |
| `dev` | Permanente. Ambiente de testing donde se integra todo. |
| `feature/...`, `fix/...` | Una por tarea, salen de `dev` y vuelven a `dev`. |

```
feature/... ─┐
fix/...     ─┼─► dev ──(probado)──► main
...         ─┘
```

### Antes de empezar una tarea

Traer siempre lo último de `dev` y crear la rama desde ahí:

```bash
git switch dev
git pull origin dev
git switch -c feature/nombre-corto
```

### Al terminar

```bash
git pull origin dev                      # integrar lo nuevo y resolver conflictos
git push -u origin feature/nombre-corto  # abrir el PR con base en dev
```

### Reglas

- Nadie hace commits directos en `main` ni en `dev`.
- Las ramas de tarea se borran después del merge.
- El PR de `dev` a `main` se hace con la aplicación probada y la aprobación de otro integrante.
- Nunca subir claves ni archivos `.env`.
- Las tareas se siguen en un tablero Kanban.

## Hitos

- [x] Reunión inicial y reparto de roles
- [x] Creación del repositorio
- [ ] Relevamiento de requerimientos
- [ ] Definición de backend e infraestructura
- [ ] Modelado de base de datos y API
- [ ] Desarrollo
- [ ] Presentación (primera semana de febrero de 2027)
