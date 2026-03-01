# PLAN.md - DNK-STORE Frontend MVP

Este documento define la arquitectura, estructura y plan de implementación para el frontend de DNK-STORE, una plataforma de venta de cursos en video.

## 1. Alcance del MVP Frontend
El objetivo es construir una aplicación "Frontend-First" completa y navegable, simulando el backend.
- **Tecnologías Core**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, Shadcn/ui, Magic UI, React Query + Zustand, React Hook Form + Zod.
- **Enfoque**: Screaming Architecture (organización por módulos/features funcionales).
- **Simulación**: Mock data robusta y servicios "stub" para desacoplar el desarrollo del backend real (Spring Boot).

## 2. Arquitectura Frontend (Screaming Architecture & Route Groups)

La arquitectura utiliza **Next.js Route Groups** para separar contextos de layout y lógica de negocio.

### Estructura de Route Groups
1.  **`(main)`**: Contexto principal de la aplicación (Storefront).
    *   Incluye: Navbar, Footer, Home, Catálogo, Carrito.
    *   Layout: `src/app/(main)/layout.tsx` (Contiene Navbar/Footer).
2.  **`(admin)`**: Contexto del Panel Administrativo.
    *   Incluye: Dashboard, Gestión de Pedidos, Productos, etc.
    *   Layout: `src/app/(admin)/layout.tsx` (Contiene Sidebar y Admin Header).
    *   Ruta base: `/admin`.
3.  **`(admin-auth)`**: Contexto de Autenticación Administrativa.
    *   Incluye: Login de Admin.
    *   Layout: Sin layout compartido (diseño independiente).
    *   Ruta base: `/admin/login`.
4.  **Root (External)**: Páginas que requieren diseño limpio sin navegación global.
    *   Incluye: Login de Usuario (`/login`), Registro (`/register`), 404.

### Capas Lógicas
1.  **App Layer (`src/app`)**: Routing y Layouts. Delegación a componentes de features.
2.  **Domain Layer (`src/courses`, `src/cart`, `src/admin`, `src/auth`)**: Módulos de negocio.
3.  **Shared UI Layer (`src/shared`)**: Componentes visuales (Shadcn UI) y Layouts compartidos.
4.  **Core/Lib Layer (`src/lib`)**: Utilidades y configuración.

## 3. Estructura de Carpetas Actualizada

```
src/
│
├── app/                          # 🔹 Routing de Next (infra)
│   ├── (main)/                   # 🛍️ Tienda Pública
│   │   ├── layout.tsx            # Navbar + Footer
│   │   ├── page.tsx              # Home
│   │   ├── cart/page.tsx
│   │   ├── courses/page.tsx
│   │   └── my-courses/page.tsx
│   │
│   ├── (admin)/                  # 🛠️ Panel Admin
│   │   ├── layout.tsx            # Sidebar + Header
│   │   └── admin/
│   │       ├── page.tsx          # Dashboard
│   │       ├── orders/page.tsx
│   │       ├── products/page.tsx
│   │       └── ...
│   │
│   ├── (admin-auth)/             # 🔐 Auth Admin
│   │   └── admin/
│   │       └── login/page.tsx    # /admin/login
│   │
│   ├── login/page.tsx            # 👤 Auth Usuario (External)
│   ├── register/page.tsx         # 👤 Auth Usuario (External)
│   ├── layout.tsx                # Root Layout (Providers)
│   ├── globals.css
│   └── not-found.tsx
│
├── auth/                         # 🔥 Módulo de Autenticación
│   ├── LoginForm.tsx
│   ├── RegisterForm.tsx
│   └── types.ts
│
├── admin/                        # 🔥 Módulo Admin (Lógica)
│   ├── AdminDashboard.tsx
│   └── ...
│
├── shared/                       # ♻️ Reutilizable
│   ├── ui/                       # Shadcn Components
│   ├── layout/                   # Navbar, Footer
│   └── providers/                # ThemeProvider, QueryClient
│
└── lib/                          # 🌍 Config global
```

## 4. Mapa de Rutas (Routing)

### Públicas / Usuario
- `/` - Home Page (Landing)
- `/cart` - Carrito de Compras
- `/courses/[slug]` - Detalle del Curso
- `/login` - Login Usuario (Diseño limpio)
- `/register` - Registro Usuario (Diseño limpio)

### Privadas (Estudiante)
- `/my-courses` - Biblioteca del alumno

### Admin (Separado)
- `/admin` - Dashboard (Requiere Auth Admin)
- `/admin/orders` - Gestión de Pedidos
- `/admin/products` - Gestión de Productos
- `/admin/login` - Login Exclusivo de Administrador (Diseño "Portal Seguro")

## 5. Estrategia de Autenticación
- **Separación de Roles**:
    - **Usuarios**: Login en `/login`. Redirección a `/` o `/my-courses`.
    - **Admins**: Login en `/admin/login`. Redirección a `/admin`.
- **UI**:
    - Login de usuario: Enfocado en conversión y facilidad de acceso.
    - Login de admin: Enfocado en seguridad y sobriedad (Diseño "Portal").

## 6. Estado y Datos
- **Zustand**: Gestión de estado global (Carrito, Sesión).
- **Mock Data**: Simulación de respuestas de backend para desarrollo frontend.
