export default function TablaProductos({ productos }) {
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%', margin: '20px 0' }}>
      <thead>
        <tr style={{ borderBottom: '2px solid #333' }}>
          <th style={{ padding: '8px', textAlign: 'left' }}>Nombre</th>
          <th style={{ padding: '8px', textAlign: 'left' }}>Precio</th>
          <th style={{ padding: '8px', textAlign: 'left' }}>Stock</th>
          <th style={{ padding: '8px', textAlign: 'left' }}>Stock Mínimo</th>
        </tr>
      </thead>
      <tbody>
        {productos.map((p) => (
          <tr key={p._id} style={{ borderBottom: '1px solid #ddd' }}>
            <td style={{ padding: '8px' }}>{p.nombre}</td>
            <td style={{ padding: '8px' }}>{p.precio}</td>
            <td style={{ padding: '8px' }}>{p.stock}</td>
            <td style={{ padding: '8px' }}>{p.stockMinimo}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

