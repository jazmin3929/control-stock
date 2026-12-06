import { useState, useCallback } from 'react';
import Home from './pages/Home.jsx';
import Ventas from './pages/Ventas.jsx';
import Reposicion from './pages/Reposicion.jsx';
import Alertas from './pages/Alertas.jsx';
import { productosAPI } from './services/api.js';

function App() {
  const [vista, setVista] = useState('home');
  const [productos, setProductos] = useState([]);

  const cargarProductos = useCallback(async () => {
    const respuesta = await productosAPI.listar();
    setProductos(respuesta.data || []);
  }, []);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1>Control de Stock</h1>
      <nav style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setVista('home')}
          style={{ marginRight: '10px', padding: '8px 16px', cursor: 'pointer' }}
        >
          Productos
        </button>
        <button
          onClick={() => setVista('ventas')}
          style={{ marginRight: '10px', padding: '8px 16px', cursor: 'pointer' }}
        >
          Ventas
        </button>
        <button
          onClick={() => setVista('reposicion')}
          style={{ marginRight: '10px', padding: '8px 16px', cursor: 'pointer' }}
        >
          Reposición
        </button>
        <button
          onClick={() => setVista('alertas')}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          Alertas de Stock
        </button>
      </nav>

      {vista === 'home' && <Home productos={productos} cargarProductos={cargarProductos} />}
      {vista === 'ventas' && <Ventas cargarProductos={cargarProductos} />}
      {vista === 'reposicion' && <Reposicion />}
      {vista === 'alertas' && <Alertas />}
    </div>
  );
}

export default App;