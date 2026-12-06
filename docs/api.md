# Documentación de la API — Control de Stock

Base URL: `http://localhost:3000` (configurable mediante variables de entorno)

Todas las respuestas exitosas siguen el formato:
```json
{ "ok": true, "data": <contenido> }
```

Todas las respuestas de error siguen el formato:
```json
{ "ok": false, "error": { "code": <código HTTP>, "message": "<descripción>" } }
```

---

## Endpoints

### 1. Listar todos los productos

**GET** `/productos`

Devuelve un array de todos los productos registrados, ordenados por fecha de creación descendente.

**Respuesta exitosa (200):**
```json
{ "ok": true, "data": [ { "_id": "...", "nombre": "...", "precio": 1000, "stock": 10, "stockMinimo": 5, "createdAt": "...", "updatedAt": "..." } ] }
```

**Errores posibles:**
- `500` — Error interno del servidor: `'Error al listar productos'`

---

### 2. Crear un producto

**POST** `/productos`

Crea un nuevo producto con los datos enviados en el cuerpo de la solicitud.

**Cuerpo de la solicitud:**
```json
{
  "nombre": "string (requerido)",
  "precio": "número (requerido, >= 0)",
  "stock": "número (requerido, >= 0)",
  "stockMinimo": "número (requerido, >= 0)"
}
```

**Respuesta exitosa (201):**
```json
{ "ok": true, "data": { "_id": "...", "nombre": "...", "precio": 1000, "stock": 10, "stockMinimo": 5, "createdAt": "...", "updatedAt": "..." } }
```

**Errores posibles:**
- `400` — Error de validación de Mongoose (nombre faltante, precio negativo, stock negativo, stock mínimo negativo).
- `500` — Error interno del servidor: `'Error al crear producto'`

---

### 3. Listar productos con stock bajo el mínimo

**GET** `/productos/stock-bajo`

Devuelve los productos cuyo `stock` es menor que su `stockMinimo`, ordenados por urgencia.

**Ordenamiento:**
1. Se obtienen todos los productos ordenados por `createdAt` descendente.
2. Se filtran solo aquellos donde `stock < stockMinimo`.
3. Se ordenan por urgencia descendente: `(stockMinimo - stock)` mayor primero.
4. Si hay empate en urgencia, se ordenan por `stock` ascendente (menor stock primero).

**Respuesta exitosa (200):**
```json
{ "ok": true, "data": [ { "_id": "...", "nombre": "...", "precio": 1000, "stock": 2, "stockMinimo": 5 } ] }
```

Si no hay productos con stock bajo, devuelve un array vacío.

**Errores posibles:**
- `500` — Error interno del servidor: `'Error al obtener stock bajo'`

---

### 4. Registrar una venta

**POST** `/ventas`

Registra una venta descontando `cantidad` unidades del stock del producto identificado por `productoId`. El descuento se realiza de forma atómica solo si hay stock suficiente.

**Cuerpo de la solicitud:**
```json
{
  "productoId": "string ObjectId (requerido, debe ser un ID de MongoDB válido)",
  "cantidad": "número entero (requerido, > 0)"
}
```

**Validaciones previas (middleware `validarCantidadPositiva`):**
- `cantidad` debe estar presente en el cuerpo.
- `cantidad` debe ser un número entero válido.
- `cantidad` debe ser mayor a cero.

**Validaciones del controlador:**
- `productoId` debe estar presente en el cuerpo.

**Validaciones del servicio:**
- `productoId` debe ser un ObjectId válido de MongoDB.
- El producto debe existir en la base de datos.
- Debe haber stock suficiente (`stock >= cantidad`).

**Respuesta exitosa (200):**
```json
{ "ok": true, "data": { "_id": "...", "nombre": "...", "precio": 1000, "stock": 8, "stockMinimo": 5, "createdAt": "...", "updatedAt": "..." } }
```

**Errores posibles:**
- `400` — `'La cantidad es obligatoria'`, `'La cantidad debe ser un número entero válido'`, `'La cantidad debe ser mayor a cero'`, `'El ID del producto es obligatorio'`, `'ID de producto inválido'`
- `404` — `'Producto no encontrado'`
- `409` — `'Stock insuficiente. Disponibles: N'`
- `500` — `'Error al registrar venta'`

---

### 5. Reponer stock

**POST** `/reponer`

Suma `cantidad` unidades al stock del producto identificado por `productoId`.

**Cuerpo de la solicitud:**
```json
{
  "productoId": "string ObjectId (requerido, debe ser un ID de MongoDB válido)",
  "cantidad": "número entero (requerido, > 0)"
}
```

**Validaciones previas (middleware `validarCantidadPositiva`):**
- `cantidad` debe estar presente en el cuerpo.
- `cantidad` debe ser un número entero válido.
- `cantidad` debe ser mayor a cero.

**Validaciones del controlador:**
- `productoId` debe estar presente en el cuerpo.

**Validaciones del servicio:**
- `productoId` debe ser un ObjectId válido de MongoDB.
- El producto debe existir en la base de datos.

**Respuesta exitosa (200):**
```json
{ "ok": true, "data": { "_id": "...", "nombre": "...", "precio": 1000, "stock": 15, "stockMinimo": 5, "createdAt": "...", "updatedAt": "..." } }
```

**Errores posibles:**
- `400` — `'La cantidad es obligatoria'`, `'La cantidad debe ser un número entero válido'`, `'La cantidad debe ser mayor a cero'`, `'El ID del producto es obligatorio'`, `'ID de producto inválido'`
- `404` — `'Producto no encontrado'`
- `500` — `'Error al reponer stock'`

---

## Códigos de estado HTTP

| Código | Significado |
|--------|-------------|
| 200 | Operación exitosa |
| 201 | Recurso creado exitosamente |
| 400 | Solicitud incorrecta (validación fallida, campos faltantes o inválidos) |
| 404 | Recurso no encontrado (producto inexistente) |
| 409 | Conflicto (stock insuficiente para completar la venta) |
| 500 | Error interno del servidor |

---

## Formato de errores

Todos los errores devuelven un cuerpo JSON con la siguiente estructura:

```json
{
  "ok": false,
  "error": {
    "code": 400,
    "message": "Descripción del error"
  }
}
```

El middleware centralizado `errorHandler` captura errores no controlados y los responde con este formato uniforme, donde `error.code` contiene el código HTTP correspondiente.

---

## Modelo de datos — Producto

Campo | Tipo | Requerido | Restricciones | Valor por defecto
------|------|-----------|---------------|------------------
`nombre` | String | Sí | No vacío, trim aplicado | —
`precio` | Number | Sí | >= 0 | —
`stock` | Number | Sí | >= 0 | 0
`stockMinimo` | Number | Sí | >= 0 | —
`createdAt` | Date | No | Generado automáticamente | —
`updatedAt` | Date | No | Generado automáticamente | —

---

**Nota:** Esta documentación refleja únicamente los endpoints implementados en el backend (`backend/src/`). No se documentan endpoints que no existen en el código fuente.