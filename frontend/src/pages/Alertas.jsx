import { useState, useEffect } from 'react';
import TablaProductos from '../components/TablaProductos.jsx';
import { productosAPI } from '../services/api.js';

export default function Alertas() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarAlertas() {
      try {
        setCargando(true);
        setError(null);
        const respuesta = await productosAPI.stockBajo();
        setProductos(respuesta.data || []);
      } catch (err) {
        setError(err.message || 'Error al cargar alertas de stock bajo');
      } finally {
        setCargando(false);
      }
    }
    cargarAlertas();
  }, []);

  if (cargando) {
    return <div>Cargando alertas...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }
  if (productos.length === 0) {
    return (
      <div>
        <h2>Productos con Stock Bajo el Mínimo</h2>
        <p>No hay productos con stock bajo el mínimo.</p>
      </div>
    );
  }
  return (
    <div>
      <h2>Productos con Stock Bajo el Mínimo</h2>
      <TablaProductos productos={productos} />
    </div>
  );
}