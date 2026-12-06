import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProductoCard from '../src/components/ProductoCard.jsx';

describe('ProductoCard', () => {
  it('debería mostrar el nombre del producto', () => {
    const producto = { _id: '1', nombre: 'Laptop', precio: 1000, stock: 5, stockMinimo: 2 };
    render(<ProductoCard producto={producto} />);
    expect(screen.getByText('Laptop')).toBeInTheDocument();
  });

  it('debería mostrar el precio del producto', () => {
    const producto = { _id: '1', nombre: 'Laptop', precio: 1000, stock: 5, stockMinimo: 2 };
    render(<ProductoCard producto={producto} />);
    expect(screen.getByText('Precio: $1000')).toBeInTheDocument();
  });

  it('debería mostrar el stock actual', () => {
    const producto = { _id: '1', nombre: 'Laptop', precio: 1000, stock: 5, stockMinimo: 2 };
    render(<ProductoCard producto={producto} />);
    expect(screen.getByText('Stock: 5')).toBeInTheDocument();
  });
});