# Control de Stock

Aplicación full-stack de control de stock para un comercio. **Opción B: Control de stock**.

## Tecnologías
- MongoDB Atlas + Mongoose
- Node.js + Express
- React + Vite
- JavaScript

## Estructura
- `backend/`: API REST con Node.js y Express
- `frontend/`: Interfaz de usuario con React y Vite

## Requisitos previos
- Node.js (versión 18 o superior recomendada)
- npm (versión 9 o superior)
- Cuenta de MongoDB Atlas (clúster creado)
- Git (opcional, para clonar el repositorio)

## Instalación

### Backend
1. Ingresar a la carpeta `backend`:
   ```bash
   cd backend
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```

### Frontend
3. Ingresar a la carpeta `frontend`:
   ```bash
   cd frontend
   ```
4. Instalar dependencias:
   ```bash
   npm install
   ```

## Configuración de variables de entorno

Crear el archivo `backend/.env` copiando el ejemplo y completando con los datos reales:

```bash
cp backend/.env.example backend/.env
```

El archivo `backend/.env.example` contiene las siguientes variables:

```
# Puerto del servidor backend
PORT=3000

# URI de conexión a MongoDB Atlas (producción)
MONGO_URI=mongodb+srv://<usuario>:<contraseña>@cluster.mongodb.net/control-stock?retryWrites=true&w=majority

# URI de conexión a MongoDB Atlas para pruebas (base de datos independiente)
MONGO_URI_TEST=mongodb+srv://<usuario>:<contraseña>@cluster.mongodb.net/control-stock-test?retryWrites=true&w=majority
```

**Importante:** Completar los campos `MONGO_URI` y `MONGO_URI_TEST` con las credenciales del clúster MongoDB Atlas creado. No comitear el archivo `.env` con credenciales reales en repositorios públicos.

## Iniciar el proyecto

### Modo desarrollo

#### Backend
1. Desde la carpeta `backend`:
   ```bash
   npm run dev
   ```
   El servidor se iniciará en `http://localhost:3000`.

#### Frontend
2. Desde la carpeta `frontend` (en otra terminal):
   ```bash
   npm run dev
   ```
   La aplicación se abrirá en `http://localhost:5173` (por defecto de Vite).

### Modo producción
- Backend: `npm start` (ejecuta `node src/server.js`)
- Frontend: `npm run build` seguido de `npm run preview`

## Ejecutar pruebas

### Backend (Jest)
```bash
cd backend
npm test
```
Ejecuta las pruebas del backend usando Jest en modo bandea. Los tests están definidos en la configuración de Jest del proyecto.

### Frontend (Vitest)
```bash
cd frontend
vitest --run --pool=threads
```
Ejecuta las pruebas del frontend usando Vitest 2.1.9 con pool de hilos. **Nota:** Este comando no debe ejecutarse si la disponibilidad de RAM es inferior a 1 GB, ya que jsdom + Node.js consumen memoria significativa. Se recomienda usar `vitest --run --maxWorkers=1 --minWorkers=1 --no-file-parallelism` en equipos con memoria limitada.

## Documentación

- `docs/api.md` - Documentación de los endpoints de la API REST backend
- `docs/prompts.md` - Registro de prompts utilizados durante el desarrollo
- `docs/reflexion.md` - Reflexión final del proyecto

## Herramienta de IA
Desarrollado con asistencia de Cline utilizando el modelo NVIDIA Nemotron 3.5 Super VL integrado en VS Code.

## Enlaces

### Repositorio GitHub
No se dispone de un enlace verificable al repositorio GitHub público en la configuración actual del proyecto.

### Despliegue
No hay URLs de despliegue (producción o staging) configuradas en este momento. El proyecto está en configuración local para desarrollo y pruebas.
