# SPEC 03 — Agregar niño en modal

> **Status:** Approved
> **Depends on:** SPEC 01
> **Date:** 2026-12-02
> **Objective:** Convertir `agregar-nino.dc.html` en un modal nativo que se abre desde el botón "Agregar niño" de `/kids`, valida nombre y fecha de nacimiento, guarda el niño en `sessionStorage` y muestra una burbuja de éxito.

## Scope

**In:**

- Abrir un modal con `<dialog>` desde el botón "Agregar niño" de `/kids`; el enlace `href="#"` actual deja de existir.
- Replicar la tarjeta del mockup: header con "Cancelar", "Agregar niño" y "Guardar"; labels `NOMBRE COMPLETO`, `FECHA DE NACIMIENTO`, `SALA`, `ALERGIAS (ETIQUETAS)` y `NOTAS MÉDICAS`.
- Estilos del mockup: tarjeta `max-w-[520px]`, fondo `#FBF4EC`, borde `#ECE0D0`, radio 24px, header con borde inferior `#ECE0D0`, inputs con borde 1.5px `#EADFD0` y radio 14px.
- Backdrop del diálogo en `rgba(63,54,46,.35)` y animación de entrada de 150ms.
- Campos obligatorios: nombre completo y fecha de nacimiento. Opcionales: sala, alergias y notas médicas.
- Validación de required al enviar y al salir del campo (`blur`), con errores inline debajo de cada campo.
- Fecha con máscara de escritura `dd/mm/aaaa` y calendario custom que se abre desde el ícono.
- Calendario con grilla semanal desde lunes, navegación de mes anterior/siguiente, selector de mes y año, y sin días futuros.
- Select funcional de Sala con `Soles` (default), `Luna` y `Estrellas`.
- Alergias como chips removibles a partir de texto separado por comas o Enter.
- Al cerrar con éxito: modal cerrado, niño agregado a `/kids` y burbuja verde centrada arriba de la pantalla.
- Persistencia en `sessionStorage` bajo la llave versionada `opendaycare:kids:v1`.
- Contador de la sección `SALA SOLES` recalculado con la lista combinada.
- Perfil `/kids/[id]` funcional para los niños agregados, con fecha `dd mmm aaaa` como los 8 niños del mockup.
- Avatar del niño nuevo con color determinista por nombre de una paleta de 5 tonos.
- Fallback en memoria si `sessionStorage` no está disponible.

**Out of scope (for future specs):**

- Backend, API, base de datos, autenticación o validación del lado servidor.
- Botón "Editar" del perfil y edición de niños existentes.
- Borrar niños o deshacer un alta.
- Subida de fotos o avatar personalizado.
- Persistencia en `localStorage` o entre pestañas.
- Filtrado real del buscador de `/kids`.
- Paginación, orden alfabético o agrupación por sala en el listado.
- Vincular padres desde el alta.
- Notificaciones push, emails o recordatorios.
- Burbuja roja de error de guardado conectada a un backend; queda definida pero no se dispara en el mock.

## Data model

Se extiende `Kid` con un campo opcional para no perder las notas médicas del alta:

```ts
export type Kid = {
  // ...campos actuales de lib/kids.ts
  allergies: string;
  medicalNotes?: string;
};

// lib/kids.ts
export const ROOM_OPTIONS = ["Soles", "Luna", "Estrellas"] as const;
export type Room = (typeof ROOM_OPTIONS)[number];

export const NEW_KIDS_STORAGE_KEY = "opendaycare:kids:v1";

export const KID_PALETTE = [
  { avatarBackground: "#A9D9E8", avatarColor: "#1F7A93" },
  { avatarBackground: "#F4B8CC", avatarColor: "#C44A7A" },
  { avatarBackground: "#B9DEC4", avatarColor: "#3E8B62" },
  { avatarBackground: "#F4DC8E", avatarColor: "#9A7B1E" },
  { avatarBackground: "#C9B6E8", avatarColor: "#7B5FC0" },
] as const;
```

El borrador del formulario vive en el componente del modal, no se persiste:

```ts
type AddKidDraft = {
  name: string;
  birthDate: string; // dd/mm/aaaa tal como se muestra en el input
  room: Room;
  allergies: string[]; // etiquetas normalizadas y sin duplicados
  medicalNotes: string;
};

type AddKidFieldErrors = {
  name?: string;
  birthDate?: string;
};
```

Helpers nuevos en `lib/kids.ts`:

| Helper | Firma | Función |
| --- | --- | --- |
| `maskBirthDate` | `(value: string) => string` | Deja solo dígitos y los agrupa `dd/mm/aaaa` mientras se escribe. |
| `parseBirthDate` | `(value: string) => Date \| null` | Convierte `dd/mm/aaaa` en fecha local; `null` si es imposible (`31/02/2022`). |
| `formatBirthDateForProfile` | `(date: Date) => string` | Devuelve `12 mar 2022` con `Intl.DateTimeFormat("es-AR", { day: "numeric", month: "short", year: "numeric" })`. |
| `calculateAge` | `(date: Date, today?: Date) => number` | Años cumplidos a hoy. |
| `pickKidPalette` | `(name: string) => PaletteEntry` | Suma de code points del nombre con módulo 5 sobre `KID_PALETTE`. |
| `readStoredKids` | `() => Kid[]` | Lee y valida `sessionStorage`; `[]` si falla. |
| `writeStoredKids` | `(kids: Kid[]) => void` | Escribe el arreglo completo; atrapa la excepción. |
| `createKid` | `(draft: AddKidDraft) => Kid` | Arma el registro completo. |

`createKid` produce: `id: "new-${crypto.randomUUID()}"`, `age` calculado, `parentsCount: 0`, `parents: []`, `badge` con la primera alergia (`#FBD8CC` / `#D9684A`), `allergies` unido por `, ` o `"Sin alergias ni notas registradas."` cuando está vacío, `medicalNotes` vacío como `undefined`, `enrollmentDate: "hoy"` y `classroom` con la sala elegida.

## Implementation plan

1. Extender `lib/kids.ts` con `medicalNotes?`, `ROOM_OPTIONS`, `Room`, `NEW_KIDS_STORAGE_KEY`, `KID_PALETTE`, `maskBirthDate`, `parseBirthDate`, `formatBirthDateForProfile`, `calculateAge`, `pickKidPalette`, `readStoredKids`, `writeStoredKids` y `createKid`. Verificación: `npx tsc --noEmit` pasa y los 8 niños actuales no cambian.
2. Crear `components/add-kid-dialog.tsx` (`'use client'`) con el `<dialog>` y el header del mockup; `showModal()` al abrir, cierre con "Cancelar", Escape o clic en el backdrop, y reset completo al cerrar. Verificación: el modal se abre desde el botón, se cierra con las tres vías y el foco vuelve al botón.
3. Implementar los campos Nombre completo, Sala y Notas médicas con los estilos del mockup y el foco inicial en el nombre. Verificación: el modal se ve como la tarjeta del mockup a 520px y 24px de radio.
4. Construir `components/kid-birth-date-picker.tsx`: input con máscara `dd/mm/aaaa`, ícono de calendario y popover con grilla de días, flechas de mes, selects de mes y año, y `max` en hoy. Verificación: escribir `12032022` muestra `12/03/2022`; elegir en el calendario escribe el mismo valor; `31/02/2022` no se acepta.
5. Agregar el input de alergias con chips removibles: Enter o coma crea la etiqueta, `×` la quita, se ignoran vacías y duplicadas. Verificación: `Maní, Lactosa` produce dos chips y quitarlas deja el campo vacío.
6. Cablear el submit: validar nombre y fecha, mostrar errores inline y mantener el foco en el primer campo inválido. Con datos válidos, `createKid`, `writeStoredKids`, cierre del modal y llamada al callback de éxito. Verificación: sin nombre el modal no se cierra; completo se cierra y agrega el niño.
7. Crear `components/kids-directory.tsx` (`'use client'`): recibe los 8 niños del mockup, hidrata los de `sessionStorage` en un efecto, combina ambos arreglos, calcula el contador y renderiza el grid. Verificación: el listado arranca con 8 y pasa a 9.
8. Implementar la burbuja de feedback en `components/kids-directory.tsx`: banda fija arriba centrada, `role="status"`, cierre con `×` y temporizador de 4 segundos. Verificación: tras guardar aparece la banda verde y desaparece sola.
9. Convertir `app/kids/page.tsx` en un shell server que renderiza `<KidsDirectory initialKids={kids} />`. Verificación: `/kids` sigue siendo estático y con los mismos estilos.
10. Crear `components/kid-profile.tsx` (`'use client'`) con el markup actual del perfil y un wrapper cliente en `app/kids/[id]/page.tsx` que resuelve los niños de `sessionStorage`; los ids desconocidos siguen llamando a `notFound()`. Verificación: `/kids/new-<id>` muestra nombre, fecha `dd mmm aaaa`, sala, ingreso "hoy" y la tarjeta de alergias y notas; `/kids/999` mantiene el 404.
11. Ejecutar `npx tsc --noEmit`, `npm run build` y una prueba manual del flujo completo. Verificación: build sin errores y alta visible después de recargar la pestaña.

## Acceptance criteria

- [ ] El botón "Agregar niño" de `/kids` abre un `<dialog>` centrado con el backdrop `rgba(63,54,46,.35)`.
- [ ] El modal muestra el header "Cancelar · Agregar niño · Guardar" y los labels `NOMBRE COMPLETO`, `FECHA DE NACIMIENTO`, `SALA`, `ALERGIAS (ETIQUETAS)` y `NOTAS MÉDICAS`.
- [ ] La tarjeta mide como máximo 520px, usa fondo `#FBF4EC`, borde `#ECE0D0`, radio 24px e inputs con borde `#EADFD0` y radio 14px.
- [ ] "Cancelar", Escape y clic en el backdrop cierran el modal; el foco vuelve al botón "Agregar niño".
- [ ] Al abrir, el formulario está vacío, la Sala arranca en "Soles" y el foco está en Nombre completo.
- [ ] Enviar sin nombre o sin fecha no cierra el modal y muestra el error debajo del campo correspondiente.
- [ ] El error de un campo desaparece al corregirlo, sin volver a guardar.
- [ ] El campo de fecha acepta solo dígitos y arma `dd/mm/aaaa` mientras se escribe.
- [ ] El ícono de calendario abre el popover con el mes de la fecha o el actual, con flechas y selects de mes y año.
- [ ] Elegir un día del calendario escribe `dd/mm/aaaa` en el input y cierra el calendario.
- [ ] No se pueden elegir ni aceptar fechas futuras; una fecha inexistente como `31/02/2022` muestra error.
- [ ] El campo de alergias convierte `Maní, Lactosa` en dos chips removibles y no duplica etiquetas.
- [ ] Enviar con nombre y fecha válidos cierra el modal y muestra la banda verde "Niño agregado" arriba de la pantalla.
- [ ] La banda verde se cierra con `×` y desaparece sola a los 4 segundos.
- [ ] Después de guardar, `/kids` muestra el niño nuevo al final y el contador pasa de "8 niños" a "9 niños".
- [ ] El niño nuevo conserva su tarjeta después de recargar dentro de la misma pestaña.
- [ ] El perfil del niño nuevo muestra nombre, fecha `dd mmm aaaa`, sala elegida, ingreso "hoy" y la tarjeta de alergias y notas.
- [ ] Un id inexistente como `/kids/999` sigue mostrando el 404.
- [ ] Sin `sessionStorage` disponible, el alta funciona en memoria durante la visita y no rompe la pantalla.
- [ ] Se usan los tokens de `app/globals.css` y la tipografía Fredoka/Nunito, sin nuevas dependencias.
- [ ] `npx tsc --noEmit` y `npm run build` pasan sin errores.

## Decisions

- **Sí:** `<dialog>` nativo. Trae overlay, foco atrapado, Escape y retorno de foco sin código artesanal.
- **Sí:** el modal se cierra al guardar con datos válidos y el resultado se comunica con una burbuja. Elegido por el usuario; no se muestra un cartel de éxito dentro del modal.
- **Sí:** la burbuja es una banda fija arriba y centrada, `role="status"`, con cierre manual y temporizador de 4 segundos. Elegida sobre esquina y persistente.
- **Sí:** la burbuja roja de error queda definida pero solo se dispara cuando exista backend; en el mock el guardado válido siempre da verde. Evita inventar un fallo falso.
- **Sí:** errores de required inline debajo de cada campo, en submit y blur. Distintos de la burbuja, que informa el resultado del guardado.
- **Sí:** validación antes de cerrar. Si faltan required, el modal queda abierto para corregir.
- **Sí:** fecha por texto con máscara `dd/mm/aaaa` más calendario custom. Se descartó `<input type="date">` porque no reproduce el diseño ni el formato pedido.
- **Sí:** calendario propio con `Intl.DateTimeFormat("es-AR")`. No se agrega `date-fns`, `react-day-picker` ni ninguna dependencia.
- **Sí:** Sala con `Soles`, `Luna` y `Estrellas`, default `Soles`. Pedido por el usuario.
- **Sí:** `sessionStorage` con llave versionada `opendaycare:kids:v1`. Sobrevive a navegación y recarga de la pestaña, y se limpia al cerrarla; es lo más cercano a "mock sin backend".
- **Sí:** el perfil pasa a un wrapper cliente para resolver los niños de `sessionStorage`. Los 8 perfiles estáticos siguen prerenderizados.
- **Sí:** avatar determinista por nombre sobre una paleta de 5 tonos. Mantiene el color al recargar y evita el mismatch de hidratación.
- **Sí:** contador calculado sobre la lista combinada. Pedido por el usuario.
- **Sí:** se muestra la primera alergia como badge de la tarjeta. Reutiliza el patrón existente de `KidCard`.
- **Sí:** se agrega `medicalNotes?` a `Kid` y la tarjeta de "Alergias y notas" muestra ambos textos. No se pierde lo que el usuario escribe.
- **Sí:** el niño nuevo se agrega al final, sin reordenar. Evita mover las tarjetas que el usuario ya vio.
- **Sí:** el formulario se resetea completo en cada apertura, incluso al cerrar con Escape o backdrop. Pedido por el usuario.
- **Sí:** `noValidate` y validación propia para que los errores sean los inline y no las burbujas del navegador.
- **No:** enviar el alta a una API o guardar en `localStorage`. Sin backend, la sesión de pestaña alcanza y no ensucia el navegador.
- **No:** editar o eliminar niños desde este modal. Va en otro spec.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| `sessionStorage` inseguro en pestaña privada o deshabilitado | Todas las lecturas y escrituras van en `try/catch`; en falla, el alta sigue en memoria durante la visita. |
| El niño nuevo desaparece al cerrar la pestaña | Limitación documentada del mock; la persistencia real llega con el backend. |
| Desajuste de hidratación al leer `sessionStorage` | La lectura ocurre en `useEffect`; el primer render muestra solo los 8 niños y luego aparece el noveno. |
| La URL `/kids/new-<uuid>` depende del `sessionStorage` de esa pestaña | El perfil solo resuelve en la misma pestaña; fuera de ella se comporta como id desconocido (404). |
| Cerrar con Escape o backdrop descarta lo escrito | El usuario eligió "siempre vacío"; la limitación es conocida y está en las decisiones. |
| El calendario custom concentra lógica de fechas | Se cubren días del mes, año bisiesto y rango 1900–hoy; `parseBirthDate` reutiliza la misma validación que el submit. |
| La burbuja convive con el backdrop del `<dialog>` | Se renderiza fuera del diálogo con `z-index` mayor y después del cierre para que no quede atrapada por el top layer. |

## What is **not** in this spec

- Backend, API, base de datos o autenticación.
- Editar, eliminar o buscar niños.
- Persistencia entre sesiones o entre pestañas.
- Fotos o avatares personalizados.
- Padres vinculados desde el alta.
- La burbuja roja conectada a un fallo real.

Cada uno de esos puntos, si llega, va en su propio spec.
