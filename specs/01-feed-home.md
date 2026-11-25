# SPEC 01 — Home del feed con el diseño de `feed.dc.html`

> **Status:** Implemented
> **Depends on:** Ninguna
> **Date:** 2026-11-22
> **Objective:** Replicar en `/` el feed del mockup `references/pantallas/feed.dc.html` con Tailwind v4, fuentes autocontenidas, datos estáticos y un drawer móvil, sin autenticación ni base de datos.

## Scope

**In:**

- Reemplazar el placeholder de `app/page.tsx` por el feed completo: sidebar, saludo, composer, separador "PUBLICADO HOY" y 3 publicaciones.
- Definir tokens de color, tipografía, reset y scrollbar en `app/globals.css` con Tailwind v4.
- Cargar Fredoka y Nunito con `next/font/google` en `app/layout.tsx`.
- Enlaces decorativos `href="#"` para toda la navegación.
- Textos literales del mockup, incluida la fecha fija "martes 17 jun".
- Adaptación móvil por debajo de 768px: header compacto (logo + avatar "C" + hamburger), drawer con clon del sidebar, backdrop, cierre por Escape/backdrop/enlace y transición slide + fade de 200ms.
- Componente cliente aislado para el estado del drawer.

**Out of scope (for future specs):**

- Autenticación, login, sesión y roles.
- Base de datos, API y persistencia.
- Crear, editar, reaccionar o comentar publicaciones.
- Las rutas `/ninos`, `/avisos`, `/mi-cuenta`, `/crear-publicacion`, `/detalle-publicacion`, `/foto`, `/login`.
- Fotos reales: se conserva el placeholder dashed.
- Modo oscuro y animaciones en desktop.

## Data model

No se introduce persistencia ni estructura de datos nueva. Se define un array local `posts` con 3 objetos literales dentro de `app/page.tsx`, consumido por `components/post-card.tsx`:

```ts
type Post = {
  author: string;
  initial: string;
  avatarBg: string;
  avatarColor: string;
  time: string;
  kind: "LOGRO" | "ACTIVIDAD" | "ANUNCIO";
  audience: string;
  body: string;
  photoLabel?: string;
  likes: number;
  comments: number;
};
```

## Implementation plan

1. Reescribir `app/globals.css`: conservar `@import "tailwindcss"`, eliminar el bloque `prefers-color-scheme: dark` y los tokens Geist, mapear `--font-sans: var(--font-nunito)` y `--font-display: var(--font-fredoka)` en `@theme inline`, declarar los colores del mockup y la regla `::-webkit-scrollbar`. Verificación: `npm run dev` levanta sin errores de CSS.
2. Actualizar `app/layout.tsx`: importar `Fredoka` y `Nunito` desde `next/font/google` con `subsets: ["latin"]`, `display: "swap"` y `variable: "--font-fredoka"` / `"--font-nunito"`, sin `weight` por ser fuentes variables. Aplicar ambas variables al `<html>`, cambiar `lang="es"` y actualizar `metadata` a OpenDayCare. Verificación: build sin errores de fuentes. Patrón leído de `node_modules/next/dist/docs/01-app/03-api-reference/02-components/font.md`.
3. Crear `components/icons.tsx` con los SVG del mockup como constantes: sol del logo, casa, niños, campana, usuario, salida, cámara, corazón, comentario, megáfono y foto. Conservar `viewBox`, `stroke-width`, rellenos y tamaños exactos. Verificación: los 11 íconos coinciden con el HTML de referencia.
4. Crear `components/sidebar.tsx` con el markup del sidebar en Tailwind: logo, botón "Nueva publicación", las 4 opciones de nav (Feed activo) y el bloque de perfil. Aceptar `onNavigate?: () => void` para que el drawer pueda cerrarse al elegir un enlace. Verificación: montado en desktop conserva 248px de ancho y `position: sticky`.
5. Crear `components/mobile-nav.tsx` con `'use client'`: estado `open`, header `md:hidden` con logo, avatar y hamburger, drawer con `<Sidebar onNavigate={...}>`, backdrop, cierre con Escape, transición de 200ms y `aria-expanded`/`aria-label`. Verificación: a 375px abre y cierra con los tres mecanismos.
6. Crear `components/post-card.tsx`: tarjeta parametrizada por `Post`, con badge por `kind`, bloque de foto opcional y fila de reacciones. Usar valores arbitrarios de Tailwind para radios, paddings y sombras. Verificación: las 3 variantes renderizan con sus contadores.
7. Reescribir `app/page.tsx`: ensamblar `<Sidebar className="hidden md:flex">`, `<MobileNav className="md:hidden">`, `<main>` con scroll propio, contenedor `max-w-[760px]`, saludo, composer, separador y `posts.map(PostCard)`. Verificación: comparación visual 1:1 contra `references/screenshots/feed.png` en ≥768px.

## Acceptance criteria

- [x] `npm run dev` sirve `/` sin errores en consola ni overlay de Next.js.
- [x] En desktop el sidebar mide 248px, es sticky y el contenido tiene `max-width: 760px` con padding `34px 40px 80px`.
- [x] Los colores coinciden: fondo `#F6ECDF`, superficie `#FFFDF9`, bordes `#ECE0D0`, degradado `#F4977E → #EE8164` y texto `#3F362E`.
- [x] Fredoka se usa en logo, "Buenas, Caro" y nombres; Nunito en el resto, sin peticiones a `fonts.googleapis.com` en runtime.
- [x] Aparecen los textos literales: "GUARDERÍA · SALA SOLES", "Buenas, Caro", "12 niños · martes 17 jun" y los 3 posts con contadores 3/1, 5/2 y 8/0.
- [x] El composer y las 3 tarjetas mantienen radios de 18px/20px, paddings y sombras del mockup.
- [x] El placeholder de foto sigue siendo un recuadro dashed de 200px con "Foto · pintando con témperas".
- [x] Todos los enlaces son `href="#"` y no producen 404.
- [x] Por debajo de 768px desaparece el sidebar y aparece el header con logo, avatar "C" y hamburger.
- [x] El drawer muestra el clon del sidebar; el panel entra deslizándose y el overlay hace fade en 200ms.
- [x] Escape, el backdrop y cualquier enlace del drawer lo cierran.
- [x] `npx tsc --noEmit` y `npm run build` pasan sin errores.
- [x] No se agregaron dependencias npm nuevas.

## Decisions

- **Sí:** Tailwind v4 con valores arbitrarios (`bg-[#F6ECDF]`, `w-[248px]`) para reproducir medidas exactas. El repo no tiene `tailwind.config.*` y el usuario eligió Tailwind.
- **Sí:** `next/font/google` con variables CSS mapeadas en `@theme inline`. Autocontenido en build, sin red en runtime; patrón verificado en la doc instalada.
- **No:** pesos ni itálica extra de Nunito. Ningún texto del feed usa itálica y ambas fuentes son variables.
- **No:** `<link>` a Google Fonts ni Geist. El mockup define Fredoka/Nunito.
- **Sí:** enlaces `href="#"`. No existen rutas ni funcionalidad todavía.
- **Sí:** textos literales del mockup, fecha fija incluida. El usuario los eligió.
- **Sí:** drawer móvil por debajo de 768px con clon del sidebar y cierre por Escape/backdrop/enlace. Decisión explícita del usuario; es la única desviación consentida del mockup.
- **Sí:** `components/mobile-nav.tsx` como único componente cliente. Mantiene `app/page.tsx` como server component bajo `cacheComponents: true`.
- **Sí:** array local `posts` y `PostCard`. Evita tres bloques duplicados sin introducir datos externos.
- **No:** modo oscuro. El mockup es claro y el `globals.css` actual lo fuerza.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| Valores arbitrarios de Tailwind difieran sutilmente del mockup | Comparar en navegador contra `references/screenshots/feed.png` y ajustar clases antes de marcar Aprobado. |
| `next/font/google` descarga fuentes durante el build y puede fallar sin red | La doc confirma autocontenido en build; verificar conectividad y reintentar. No se agrega un fallback con `<link>`. |
| El drawer introduce UI ausente en la plantilla | Queda documentado como excepción aprobada; desktop permanece 1:1. |

## What is **not** in this spec

- Autenticación o sesión.
- Base de datos o llamadas a API.
- Crear, editar, reaccionar o comentar publicaciones.
- Páginas distintas de `/`.
- Fotos reales, modo oscuro o animaciones desktop.
