import { useState } from 'react';

export default function ReposicionForm({ onSubmit }) {
  const [productoId, setProductoId] = useState('');
  const [cantidad, setCantidad] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ productoId, cantidad });
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
      <h3>Reponer Stock</h3>
      <input
        type="text"
        placeholder="ID del producto"
        value={productoId}
        onChange={(e) => setProductoId(e.target.value)}
        style={{ display: 'block', margin: '5px 0', padding: '6px' }}
      />
      <input
        type="number"
        placeholder="Cantidad"
        value={cantidad}
        onChange={(e) => setCantidad(e.target.value)}
        style={{ display: 'block', margin: '5px 0', padding: '6px' }}
      />
      <button type="submit" style={{ padding: '6px 12px', cursor: 'pointer' }}>
        Reponer
      </button>
    </form>
  );
}