import { useState, useEffect } from 'react';
import { productosAPI } from '../services/api.js';

export default function VentaForm({ onSubmit }) {
  const [productoId, setProductoId] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarProductos() {
      try {
        const respuesta = await productosAPI.listar();
        setProductos(respuesta.data || []);
        setError(null);
      } catch (err) {
        setError(err.message || 'Error al cargar productos');
      } finally {
        setCargando(false);
      }
    }
    cargarProductos();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ productoId, cantidad });
  };

  if (cargando) {
    return (
      <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
        <h3>Registrar Venta</h3>
        <p>Cargando productos...</p>
      </form>
    );
  }
  if (error) {
    return (
      <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
        <h3>Registrar Venta</h3>
        <p style={{ color: '#721c24', margin: '5px 0' }}>Error: {error}</p>
      </form>
    );
  }
  if (productos.length === 0) {
    return (
      <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
        <h3>Registrar Venta</h3>
        <p>No hay productos disponibles.</p>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
      <h3>Registrar Venta</h3>
      <select
        value={productoId}
        onChange={(e) => setProductoId(e.target.value)}
        style={{ display: 'block', margin: '5px 0', padding: '6px' }}
      >
        <option value="">Seleccionar producto</option>
        {productos.map((p) => (
          <option key={p._id} value={p._id}>
            {p.nombre} (Stock: {p.stock})
          </option>
        ))}
      </select>
      <input
        type="number"
        placeholder="Cantidad"
        value={cantidad}
        onChange={(e) => setCantidad(e.target.value)}
        style={{ display: 'block', margin: '5px 0', padding: '6px' }}
      />
      <button type="submit" style={{ padding: '6px 12px', cursor: 'pointer' }}>
        Vender
      </button>
    </form>
  );
}