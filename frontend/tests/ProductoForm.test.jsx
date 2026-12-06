import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductoForm from '../src/components/ProductoForm.jsx';

describe('ProductoForm', () => {
  it('debería llamar a onSubmit al enviar el formulario', () => {
    const onSubmit = vi.fn();
    const { container } = render(<ProductoForm onSubmit={onSubmit} />);
    const form = container.querySelector('form');
    fireEvent.submit(form);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});