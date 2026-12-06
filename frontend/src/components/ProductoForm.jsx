import { useState } from 'react';

export default function ProductoForm({ onSubmit }) {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [stockMinimo, setStockMinimo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ nombre, precio, stock, stockMinimo });
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
      <h3>Registrar Producto</h3>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        style={{ display: 'block', margin: '5px 0', padding: '6px' }}
      />
      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        style={{ display: 'block', margin: '5px 0', padding: '6px' }}
      />
      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        style={{ display: 'block', margin: '5px 0', padding: '6px' }}
      />
      <input
        type="number"
        placeholder="Stock Mínimo"
        value={stockMinimo}
        onChange={(e) => setStockMinimo(e.target.value)}
        style={{ display: 'block', margin: '5px 0', padding: '6px' }}
      />
      <button type="submit" style={{ padding: '6px 12px', cursor: 'pointer' }}>
        Guardar
      </button>
    </form>
  );
}