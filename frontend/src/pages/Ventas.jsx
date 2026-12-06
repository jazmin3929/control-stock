import { useState } from 'react';
import VentaForm from '../components/VentaForm.jsx';
import { ventasAPI } from '../services/api.js';

export default function Ventas({ cargarProductos }) {
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const [formKey, setFormKey] = useState(0);

  const handleSubmit = async ({ productoId, cantidad }) => {
    if (!productoId || productoId.trim() === '') {
      setMensaje({ texto: 'El ID del producto no puede estar vacío', tipo: 'error' });
      return;
    }

    const cantidadNum = Number(cantidad);
    if (!Number.isInteger(cantidadNum) || cantidadNum <= 0) {
      setMensaje({ texto: 'La cantidad debe ser un número entero mayor que cero', tipo: 'error' });
      return;
    }

    setLoading(true);
    setMensaje(null);

    try {
      await ventasAPI.registrar({ productoId, cantidad: cantidadNum });
      setMensaje({ texto: 'Venta registrada con éxito', tipo: 'success' });
      await cargarProductos();
      setFormKey((prev) => prev + 1);
    } catch (error) {
      setMensaje({ texto: error.message || 'Error al registrar la venta', tipo: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Registrar Venta</h2>
      {mensaje && (
        <div
          style={{
            padding: '10px',
            margin: '10px 0',
            borderRadius: '4px',
            backgroundColor:
              mensaje.tipo === 'success' ? '#d4edda' : '#f8d7da',
            color: mensaje.tipo === 'success' ? '#155724' : '#721c24',
            border: `1px solid ${
              mensaje.tipo === 'success' ? '#c3e6cb' : '#f5c6cb'
            }`,
          }}
        >
          {mensaje.texto}
        </div>
      )}
      {loading && <p>Registrando venta...</p>}
      <VentaForm key={formKey} onSubmit={handleSubmit} />
    </div>
  );
}