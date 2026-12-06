# Documentación de Prompts — Control de Stock

## Herramienta y modelo de IA

- **Herramienta:** Cline (agente de IA integrado en VS Code)
- **Modelo:** NVIDIA Nemotron 3.5 Super VL

---

## Prompt principal

No existe en el contexto disponible un prompt que contenga los cinco apartados solicitados (objetivo, contexto, restricciones, formato y criterios de finalización). Este elemento está **pendiente de definición**; no se inventará un prompt como si se hubiera utilizado.

---

## Prompts ejecutados (orden cronológico)

A continuación se listan únicamente las interacciones verificables en el contexto de esta sesión, diferenciando los **prompts originales** (primera solicitud de implementación) de las **correcciones** (ajustes posteriores sobre lo ya implementado).

### 1. Primera parte de la Etapa A2 — VentaForm.jsx (prompt original)

**Solicitud:** Modificar exclusivamente `frontend/src/components/VentaForm.jsx` para agregar `useState` con `productoId` y `cantidad`, vincular los inputs con `value` y `onChange`, ejecutar `e.preventDefault()` al enviar, llamar a `onSubmit({ productoId, cantidad })`, conservar estilos y no modificar otros archivos.

**Resultado:** Se implementó `VentaForm.jsx` con estados controlados para los dos inputs y envío de datos al componente padre.

---

### 2. Etapa A2 — Ventas.jsx: conexión con ventasAPI (prompt original)

**Solicitud:** Modificar exclusivamente `frontend/src/pages/Ventas.jsx` para importar `useState` y `ventasAPI`, recibir `{ productoId, cantidad }` desde `VentaForm`, validar que el ID no esté vacío, validar que cantidad sea un entero mayor que cero, enviar cantidad como número, mostrar mensajes de éxito y error, mostrar estado de carga, limpiar el formulario solo cuando la venta sea exitosa, conservar estructura y estilos existentes.

**Resultado:** Se implementó `Ventas.jsx` con `handleSubmit` async, validaciones, llamado a `ventasAPI.registrar()`, mensajes de éxito/error con colores, estado de carga y reinicio del formulario mediante `key={formKey}`.

---

### 3. Corrección de validación en Ventas.jsx (corrección)

**Solicitud:** Reemplazar la validación que utilizaba `parseInt` por `Number(cantidad)` y `Number.isInteger(cantidadNum)`, verificando también que `cantidadNum` sea mayor que cero. Debe rechazar cantidades vacías, cero, números negativos, decimales y valores que no sean números.

**Resultado:** Se actualizó la validación en `Ventas.jsx` usando `Number()` y `Number.isInteger()`.

---

### 4. Conexión de navegación en App.jsx (prompt original)

**Solicitud:** Modificar exclusivamente `frontend/src/App.jsx` para importar los cuatro componentes de página (`Home.jsx`, `Ventas.jsx`, `Reposicion.jsx`, `Alertas.jsx`) y reemplazar los textos "(en construcción)" por sus respectivos componentes, conservando el título, botones, navegación, diseño y estado `vista`.

**Resultado:** Se actualizó `App.jsx` con las importaciones y renderizado condicional de los cuatro componentes de página.

---

### 5. Formulario de productos — ProductoForm.jsx (prompt original)

**Solicitud:** Modificar exclusivamente `frontend/src/components/ProductoForm.jsx` para importar `useState`, crear estados para `nombre`, `precio`, `stock` y `stockMinimo`, vincular los cuatro inputs con `value` y `onChange`, ejecutar `e.preventDefault()` al enviar, llamar a `onSubmit({ nombre, precio, stock, stockMinimo })`, conservar estilos y textos.

**Resultado:** Se implementó `ProductoForm.jsx` con estados controlados para los cuatro inputs y envío de datos al padre.

---

### 6. Conexión de Home.jsx con productosAPI (prompt original)

**Solicitud:** Modificar exclusivamente `frontend/src/pages/Home.jsx` para importar `ProductoForm`, conservar carga y visualización de productos, crear `handleCrearProducto`, convertir `precio`, `stock` y `stockMinimo` a números, validar nombre no vacío y valores numéricos válidos y no negativos, usar `productosAPI.crear()`, actualizar el listado tras guardar, mostrar mensajes de éxito o error, conservar estados de carga y error existentes.

**Resultado:** Se implementó `Home.jsx` con `handleCrearProducto`, validaciones, llamado a `productosAPI.crear()`, refresco del listado con `cargarProductos()` y mensajes de éxito/error.

---

### 7. Corrección de validación en Home.jsx (corrección)

**Solicitud:** En `handleCrearProducto`: rechazar precio, stock y stockMinimo cuando estén vacíos; validar que los tres valores sean números válidos y no negativos; validar que stock y stockMinimo sean números enteros; conservar la conexión con `productosAPI.crear()`, la actualización del listado y los mensajes actuales.

**Resultado:** Se actualizó `Home.jsx` con validación de campos vacíos (`=== ''`), `Number.isFinite()` y `Number.isInteger()` para stock y stockMinimo.

---

### 8. Formulario de reposición — ReposicionForm.jsx (prompt original)

**Solicitud:** Modificar exclusivamente `frontend/src/components/ReposicionForm.jsx` para importar `useState`, crear estados para `productoId` y `cantidad`, vincular ambos inputs con `value` y `onChange`, ejecutar `e.preventDefault()` al enviar, llamar a `onSubmit({ productoId, cantidad })`, conservar estilos, textos y diseño actuales.

**Resultado:** Se implementó `ReposicionForm.jsx` con estados controlados para los dos inputs y envío de datos al padre.

---

### 9. Conexión de Reposicion.jsx con reposicionAPI (prompt original)

**Solicitud:** Modificar exclusivamente `frontend/src/pages/Reposicion.jsx` para importar `useState` y `reposicionAPI`, crear estados para loading y mensaje, implementar `handleSubmit` que reciba `productoId` y `cantidad`, validar que el ID no esté vacío, validar que la cantidad sea un número entero mayor que cero, llamar a `reposicionAPI.reponer({ productoId, cantidad: cantidadNum })`, mostrar mensaje de éxito, mostrar mensaje de error del backend, mostrar mensaje de carga, limpiar el formulario después de una reposición exitosa sin borrar datos si hay error.

**Resultado:** Se implementó `Reposicion.jsx` con `handleSubmit`, validaciones, llamado a `reposicionAPI.reponer()`, mensajes de éxito/error, estado de carga y reinicio del formulario mediante `key={formKey}`.

---

### 10. Conexión de Alertas.jsx con productosAPI.stockBajo (prompt original)

**Solicitud:** Modificar exclusivamente `frontend/src/pages/Alertas.jsx` para importar `useState` y `useEffect`, importar `productosAPI`, mantener `TablaProductos`, crear estados para productos, carga y error, ejecutar `productosAPI.stockBajo()` mediante `useEffect` al cargar la página, guardar los productos recibidos, mostrar "Cargando alertas..." mientras se obtiene la información, mostrar mensaje de error si falla, mostrar mensaje claro si no hay productos con stock bajo, mostrar productos con `TablaProductos` si los hay.

**Resultado:** Se implementó `Alertas.jsx` con `useEffect`, `productosAPI.stockBajo()`, estados de carga/error y renderizado condicional.

---

### 11. Corrección de respuesta en Alertas.jsx (corrección)

**Solicitud:** En `cargarAlertas`, reemplazar `const data = await productosAPI.stockBajo(); setProductos(data || []);` por `const respuesta = await productosAPI.stockBajo(); setProductos(respuesta.data || []);`.

**Resultado:** Se actualizó `Alertas.jsx` para usar `respuesta.data`.

---

### 12. Revisión de errores de sintaxis (consulta/revisión, no modificación)

**Solicitud:** Revisar errores de sintaxis reportados en `VentaForm.jsx` y `Home.jsx`. Se verificó que ambos archivos están sintácticamente correctos. No se realizaron modificaciones de código.

**Resultado:** Se confirmó que los archivos no tienen errores de sintaxis. Los errores reportados en el panel Problems de VS Code probablemente se deben a caché del linter o configuración del editor.

---

### 13. Creación de CLAUDE.md (prompt original)

**Solicitud:** Crear un archivo vacío `CLAUDE.md` en la raíz del proyecto `control-stock`.

**Resultado:** Se creó `CLAUDE.md` vacío en la raíz del proyecto.

---

### 14. Creación de carpeta docs (prompt original)

**Solicitud:** Crear únicamente la carpeta `docs` en la raíz del proyecto `control-stock`, sin archivos dentro.

**Resultado:** Se creó la carpeta `docs` vacía en la raíz del proyecto.

---

### 15. Documentación de la API — docs/api.md (prompt original)

**Solicitud:** Crear el archivo `docs/api.md` con la documentación de los endpoints del backend, verificando códigos HTTP, mensajes reales, formato de respuestas exitosas y de error, y ordenamiento de `GET /productos/stock-bajo`.

**Resultado:** Se creó `docs/api.md` con la documentación completa de los 5 endpoints implementados en el backend.

---

## Evidencia disponible

Los archivos enumerados corresponden a las interacciones y resultados identificados en el contexto disponible:

- `frontend/src/components/VentaForm.jsx`
- `frontend/src/pages/Ventas.jsx`
- `frontend/src/App.jsx`
- `frontend/src/components/ProductoForm.jsx`
- `frontend/src/pages/Home.jsx`
- `frontend/src/components/ReposicionForm.jsx`
- `frontend/src/pages/Reposicion.jsx`
- `frontend/src/pages/Alertas.jsx`
- `CLAUDE.md` (contiene descripción del proyecto, estructura, reglas de trabajo e historias de usuario)
- `docs/api.md` (documentación de los endpoints del backend)
- `docs/prompts.md` (registro de prompts utilizados durante el desarrollo)
- `docs/reflexion.md` (reflexión final del proyecto)

La carpeta `docs/` contiene los archivos `api.md`, `prompts.md` y `reflexion.md`.

No se generaron capturas de pantalla ni se registraron respuestas intermedias del modelo de IA durante esta sesión. No existe evidencia visual ni de interacciones parciales que pueda adjuntarse.

---

**Nota:** Este documento registra únicamente lo ejecutado en la conversación actual. No se atribuyen a Cline interacciones realizadas con otras herramientas, y no se inventan prompts, respuestas, correcciones ni evidencias que no hayan ocurrido.