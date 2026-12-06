# Control de stock

## Descripción

Aplicación web para controlar el stock de productos de un comercio. Desarrollada con el stack MERN: MongoDB, Express, React y Node.js.

Durante el desarrollo se utilizó Cline integrado en VS Code, con el modelo NVIDIA Nemotron 3.5 Super VL, como asistente de programación.

## Estructura del proyecto

La estructura actualmente implementada es:

- `backend/`: servidor desarrollado con Node.js, Express y Mongoose.
  - `src/config/`: configuración de la conexión a la base de datos.
  - `src/controllers/`: controladores.
  - `src/middlewares/`: middlewares.
  - `src/models/`: modelos de datos.
  - `src/routes/`: rutas de la API.
  - `src/services/`: lógica de negocio.
  - `tests/integration/`: pruebas de integración.

- `frontend/`: aplicación desarrollada con React y Vite.
  - `src/components/`: componentes de la interfaz.
  - `src/pages/`: páginas.
  - `src/services/`: comunicación con la API.
  - `src/tests/`: configuración de pruebas.
  - `tests/`: pruebas de componentes.

Las siguientes carpetas y documentos están pendientes de confirmar o implementar:

- `e2e/`: pruebas end-to-end con Playwright.

Los documentos de documentación ya se encuentran implementados:

- `docs/api.md`: documentación de la API.
- `docs/prompts.md`: registro de prompts utilizados.
- `docs/reflexion.md`: reflexión final del proyecto.

## Reglas de trabajo

1. Antes de escribir o modificar código, proponer un plan y esperar la aprobación del usuario.
2. No agregar funcionalidades que estén fuera de las historias de usuario definidas en Trello.
3. Solicitar autorización antes de instalar dependencias o paquetes.
4. Si una prueba falla, investigar y corregir el código de la aplicación. No modificar las pruebas únicamente para hacerlas pasar.
5. No incluir contraseñas, claves, tokens ni otros secretos en el código o en el repositorio.
6. No utilizar URLs fijas para configuraciones que deban cambiar entre entornos. Utilizar variables de entorno.
7. Mantener las respuestas de la API con los siguientes formatos:
   - Éxito: `{ ok: true, data: ... }`
   - Error: `{ ok: false, error: { code, message } }`
8. Modificar exclusivamente los archivos necesarios para cada tarea aprobada.
9. No ejecutar comandos, pruebas ni instalaciones sin autorización expresa del usuario.

## Historias de usuario

- **HU-01: Registrar un producto.** Permitir registrar productos con sus datos correspondientes.
- **HU-02: Ver todos los productos.** Permitir consultar y visualizar los productos registrados.
- **HU-03: Registrar una venta.** Permitir registrar la venta de unidades de un producto y descontarlas del stock disponible.
- **HU-04: Reponer unidades.** Permitir agregar unidades al stock de un producto.
- **HU-05: Ver productos con stock bajo.** Permitir consultar los productos cuyo stock se encuentre por debajo del mínimo establecido.