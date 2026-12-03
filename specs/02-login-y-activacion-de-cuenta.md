# SPEC 02 — Login y activación de cuenta

> **Status:** Approved
> **Depends on:** SPEC 01
> **Date:** 2026-12-02
> **Objective:** Replicar `login.dc.html` en `/` y `activar-cuenta.dc.html` en `/activate-account`, mover el feed del SPEC 01 a `/feed` y validar ambos formularios con HTML nativo, sin backend.

## Scope

**In:**

- Login en `/` con panel de marca y columna de formulario en grid `1.05fr / 1fr`.
- Eliminar el bloque "INGRESO COMO", los botones Personal/Familia y su estado de rol.
- Email con placeholder fijo `tu@email.com` y contraseña vacía con placeholder `••••••••`.
- Enlace "¿Olvidaste tu contraseña?" a `#`.
- Submit con validación nativa; si es válido, navega a `/feed`.
- Enlace "Activá tu cuenta" a `/activate-account`.
- Mover el feed a `/feed` sin cambios visuales y con metadata propia.
- Actualizar "Feed" del sidebar a `/feed` y "Cerrar sesión" a `/`; el resto de enlaces sigue en `#`.
- Activación en `/activate-account` con los literales del mockup: `M`, "Mateo · Sala Soles", código `7K4P9` y email `lucia.fernandez@gmail.com`.
- Contraseña de activación vacía con placeholder `••••••••` y borde `#F2A78E`.
- Consentimiento como bloque visual marcado, no interactivo.
- Submit de activación con validación nativa; si es válido, no navega.
- Enlace "Iniciar sesión" a `/`.
- Responsive: login apila el panel de marca arriba del formulario por debajo de 768px; activación conserva una columna con padding menor.
- Metadata por ruta.
- Componentes cliente aislados para los formularios; las páginas siguen siendo server components.

**Out of scope (for future specs):**

- Autenticación real, sesión, cookies, tokens o hash de contraseña.
- API, base de datos o persistencia de los formularios.
- Recuperación de contraseña.
- Feed de familia (`familia-feed.dc.html`).
- Selector Personal/Familia y emails por rol.
- Mensajes de error inline, estados de carga, toasts o pantalla de éxito.
- Mostrar/ocultar contraseña o "recordarme".
- Modo oscuro.
- Cambios de contenido o diseño del feed más allá de la ruta.

## Data model

No se introducen estructuras persistidas. Solo constantes literales del mockup:

```ts
const activationInvite = {
  initial: "M",
  childName: "Mateo",
  room: "Sala Soles",
  code: "7K4P9",
  email: "lucia.fernandez@gmail.com",
} as const;
```

- Los formularios son uncontrolled: leen el valor del DOM, sin estado de React.
- No se usa `localStorage`, `sessionStorage` ni cookies.

## Implementation plan

1. Crear `app/feed/page.tsx` con el contenido actual de `app/page.tsx` y `export const metadata: Metadata = { title: "Feed · OpenDayCare" }`. `/` sigue mostrando el feed y `/feed` ya funciona. Verificación: `/feed` renderiza los 3 posts.
2. Extender `SunIcon` en `components/icons.tsx` con tamaño opcional (default 21) para reutilizarlo a 26px en login y 30px en activación. Verificación: sidebar y header móvil quedan idénticos.
3. Crear `components/login-form.tsx` con `'use client'`: `<form>` con email (`type="email"`, `required`, placeholder `tu@email.com`), contraseña (`type="password"`, `required`, placeholder `••••••••`), enlace a `#`, `<button type="submit">` con el degradado del mockup, `next/link` a `/activate-account` y `useRouter().push("/feed")` en `onSubmit`. Verificación: vacío bloquea; válido navega a `/feed`.
4. Reescribir `app/page.tsx` como login: metadata "Iniciar sesión · OpenDayCare", grid `md:grid-cols-[1.05fr_1fr]`, panel de marca (degradado, círculos, logo 46px, claim 42px, pie "🌿 Guardería Sala Soles") y columna del formulario (`max-w-[392px]`) con h2, subtítulo y `<LoginForm />`. Verificación: `/` ya es login y `/feed` sigue intacto.
5. Actualizar `components/sidebar.tsx`: "Feed" a `/feed` con `next/link` y "Cerrar sesión" a `/`; mantener `#` en logo, "Nueva publicación", "Niños", "Avisos" y "Mi cuenta". Verificación: en `/feed` la opción Feed queda activa y logout vuelve a `/`.
6. Crear `components/activation-form.tsx` (`'use client'`) y `app/activate-account/page.tsx`: tarjeta de invitación, código `7K4P9`, email precargado, contraseña vacía con borde `#F2A78E`, bloque de consentimiento marcado, submit con validación nativa y `preventDefault` sin navegación, enlace "Iniciar sesión" a `/`. Metadata "Activar cuenta · OpenDayCare". Verificación: vacío bloquea; válido mantiene la URL.
7. Ajustar responsive: login `flex min-h-screen flex-col md:grid ...` con padding móvil reducido y claim de 30px; activación con `px-5 py-10` y ancho máximo 440px. Verificación: a 375px el panel queda arriba y no hay scroll horizontal.

## Acceptance criteria

- [ ] `/` muestra el login de dos columnas en ≥768px y no existe el bloque "INGRESO COMO" ni los botones Personal/Familia.
- [ ] El panel coral reproduce el degradado `155deg #F6A98E → #F2937A → #EC7E62`, los dos círculos translúcidos, el logo y el claim del mockup.
- [ ] El email muestra el placeholder fijo `tu@email.com` y la contraseña muestra `••••••••` vacía.
- [ ] "¿Olvidaste tu contraseña?" es un enlace `#` y "Activá tu cuenta" navega a `/activate-account`.
- [ ] Enviar el login vacío o con email inválido no navega y dispara la validación nativa.
- [ ] Enviar el login con email válido y contraseña no vacía navega a `/feed`.
- [ ] `/feed` renderiza el feed del SPEC 01 sin cambios: sidebar 248px, contenido `max-w-[760px]` y contadores 3/1, 5/2 y 8/0.
- [ ] En `/feed`, "Feed" apunta a `/feed` y está activo; cerrar sesión apunta a `/`; los demás enlaces del sidebar siguen en `#`.
- [ ] `/activate-account` muestra el logo, "Bienvenida a OpenDayCare", la tarjeta "M · Mateo · Sala Soles", el código `7K4P9` y el email `lucia.fernandez@gmail.com` precargado.
- [ ] La contraseña de activación arranca vacía con placeholder `••••••••` y borde `#F2A78E`; el consentimiento se ve marcado en verde.
- [ ] Enviar la activación vacía no envía; con datos válidos la URL sigue en `/activate-account`.
- [ ] "Iniciar sesión" en la activación navega a `/`.
- [ ] Por debajo de 768px el panel de marca se apila arriba del formulario y no hay scroll horizontal en `/` ni en `/activate-account`.
- [ ] Los títulos son "Iniciar sesión · OpenDayCare", "Feed · OpenDayCare" y "Activar cuenta · OpenDayCare".
- [ ] `npx tsc --noEmit` y `npm run build` pasan sin errores.
- [ ] No se agregaron dependencias npm ni se modificó `components/post-card.tsx`.

## Decisions

- **Sí:** login en `/` y feed en `/feed`. Decisión del usuario; el login pasa a ser la entrada de la app.
- **No:** login en `/login`. Se descartó para no tener dos entradas compitiendo.
- **Sí:** rutas en inglés kebab-case (`/feed`, `/activate-account`); el copy visible sigue en español. Convención pedida por el usuario.
- **Sí:** eliminar por completo el selector Personal/Familia y su estado. Pedido explícito.
- **Sí:** placeholder fijo `tu@email.com`. El usuario prefirió un literal antes que generarlo al azar.
- **Sí:** validación nativa (`required`, `type="email"`). No agrega UI que el mockup no tiene.
- **No:** mínimos de longitud de contraseña. El mockup no define política y no se inventa una.
- **Sí:** login válido navega a `/feed`; activación válida no navega. Comportamientos elegidos por el usuario.
- **Sí:** literales del mockup en la activación. Mismo criterio que el SPEC 01 con sus textos.
- **No:** leer `?code=` o `?email=` de la URL. No hay backend que emita invitaciones.
- **No:** valor literal `contraseña` en la activación. Arranca vacía con placeholder, aprobado por el usuario.
- **Sí:** markup visual idéntico al mockup: etiquetas como `<div>`, consentimiento como bloque marcado no interactivo. Solo se agrega `<form>` y se cambia el `<a>` del submit por `<button type="submit">`, mínimo necesario para que la validación nativa bloquee el envío; los estilos no cambian.
- **Sí:** apilar el panel de marca arriba del formulario en móvil. Elegido sobre ocultarlo o comprimir dos columnas.
- **Sí:** `next/link` para rutas reales y `useRouter` para la navegación posterior a la validación. Recomendado por la documentación instalada.
- **Sí:** metadata por ruta. Elegido para que cada pestaña se identifique.
- **No:** nuevas dependencias. Todo se resuelve con Next, React y Tailwind existentes.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| `/` deja de ser el feed y enlaces guardados abren el login | Cambio intencional; se actualizan "Feed" y logout. Documentado acá. |
| El consentimiento no interactivo no es accesible | Consecuencia de "markup idéntico"; queda para un spec de accesibilidad si se pide. |
| Las burbujas de validación varían por navegador | El criterio es que bloqueen el envío y muestren aviso nativo; no se comparan píxeles. |
| El panel apilado alarga el login en móvil | Paddings y tipografía del claim reducidos; la página permite scroll vertical. |
| Páginas server con islas cliente bajo `cacheComponents` | Solo los formularios llevan `'use client'`; el resto queda estático. Verificar con `npm run build`. |

## What is **not** in this spec

- Autenticación real, sesión, cookies o base de datos.
- Recuperación de contraseña.
- Feed de familia.
- Selector de rol Personal/Familia.
- Mensajes inline, toasts, estados de carga o éxito.
- Mostrar/ocultar contraseña o "recordarme".
- Modo oscuro.
