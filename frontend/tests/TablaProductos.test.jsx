import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import TablaProductos from '../src/components/TablaProductos.jsx';

describe('TablaProductos', () => {
  it('debería mostrar los productos en la tabla', () => {
    const productos = [
      { _id: '1', nombre: 'Laptop', precio: 1000, stock: 5, stockMinimo: 2 },
      { _id: '2', nombre: 'Mouse', precio: 200, stock: 1, stockMinimo: 3 },
    ];
    render(<TablaProductos productos={productos} />);
    expect(screen.getByText('Laptop')).toBeInTheDocument();
    expect(screen.getByText('Mouse')).toBeInTheDocument();
  });

  it('debería renderizar tabla vacía cuando no hay productos', () => {
    render(<TablaProductos productos={[]} />);
    const filas = screen.getAllByRole('row');
    expect(filas.length).toBe(1); // Solo la fila de encabezado
  });
});