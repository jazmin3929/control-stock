import { useState, useEffect } from 'react';
import TablaProductos from '../components/TablaProductos.jsx';
import ProductoForm from '../components/ProductoForm.jsx';
import { productosAPI } from '../services/api.js';

export default function Home({ productos, cargarProductos }) {
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    setCargando(true);
    cargarProductos()
      .then(() => setCargando(false))
      .catch(() => {
        setError('Error al cargar productos');
        setCargando(false);
      });
  }, [cargarProductos]);

  const handleCrearProducto = async ({ nombre, precio, stock, stockMinimo }) => {
    if (!nombre || nombre.trim() === '') {
      setMensaje({ texto: 'El nombre no puede estar vacío', tipo: 'error' });
      return;
    }

    if (precio === '' || stock === '' || stockMinimo === '') {
      setMensaje({ texto: 'Precio, stock y stock mínimo no pueden estar vacíos', tipo: 'error' });
      return;
    }

    const precioNum = Number(precio);
    const stockNum = Number(stock);
    const stockMinimoNum = Number(stockMinimo);

    if (!Number.isFinite(precioNum) || precioNum < 0) {
      setMensaje({ texto: 'El precio debe ser un número válido y no negativo', tipo: 'error' });
      return;
    }

    if (!Number.isFinite(stockNum) || stockNum < 0 || !Number.isInteger(stockNum)) {
      setMensaje({ texto: 'El stock debe ser un número entero válido y no negativo', tipo: 'error' });
      return;
    }

    if (!Number.isFinite(stockMinimoNum) || stockMinimoNum < 0 || !Number.isInteger(stockMinimoNum)) {
      setMensaje({ texto: 'El stock mínimo debe ser un número entero válido y no negativo', tipo: 'error' });
      return;
    }

    setCargando(true);
    setMensaje(null);

    try {
      await productosAPI.crear({ nombre, precio: precioNum, stock: stockNum, stockMinimo: stockMinimoNum });
      setMensaje({ texto: 'Producto creado con éxito', tipo: 'success' });
      await cargarProductos();
    } catch (err) {
      setMensaje({ texto: err.message || 'Error al crear el producto', tipo: 'error' });
    } finally {
      setCargando(false);
    }
  };

  if (cargando) {
    return <div>Cargando productos...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }
  return (
    <div>
      <h2>Listado de Productos</h2>
      {mensaje && (
        <div
          style={{
            padding: '10px',
            margin: '10px 0',
            borderRadius: '4px',
            backgroundColor: mensaje.tipo === 'success' ? '#d4edda' : '#f8d7da',
            color: mensaje.tipo === 'success' ? '#155724' : '#721c24',
            border: `1px solid ${mensaje.tipo === 'success' ? '#c3e6cb' : '#f5c6cb'}`,
          }}
        >
          {mensaje.texto}
        </div>
      )}
      <ProductoForm onSubmit={handleCrearProducto} />
      <TablaProductos productos={productos} />
    </div>
  );
}