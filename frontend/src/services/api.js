const API_URL = import.meta.env.PROD
  ? 'https://control-stock-api-hamm.onrender.com'
  : 'http://localhost:3000';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.error?.message || 'Error en la petición');
    error.statusCode = response.status;
    throw error;
  }

  return data;
}

export const productosAPI = {
  listar: () => request('/productos'),
  crear: (producto) => request('/productos', { method: 'POST', body: JSON.stringify(producto) }),
  stockBajo: () => request('/productos/stock-bajo'),
};

export const ventasAPI = {
  registrar: (venta) => request('/ventas', { method: 'POST', body: JSON.stringify(venta) }),
};

export const reposicionAPI = {
  reponer: (reposicion) =>
    request('/reponer', { method: 'POST', body: JSON.stringify(reposicion) }),
};