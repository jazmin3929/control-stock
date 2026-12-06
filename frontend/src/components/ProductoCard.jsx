export default function ProductoCard({ producto }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <h3>{producto.nombre}</h3>
      <p>Precio: {'$' + producto.precio}</p>
      <p>Stock: {producto.stock}</p>
      <p>Stock Mínimo: {producto.stockMinimo}</p>
    </div>
  );
}