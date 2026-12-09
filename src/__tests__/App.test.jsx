import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ShoppingList from '../ShoppingList.jsx';

describe('Lista de compras', () => {
  beforeEach(() => localStorage.clear());
  afterEach(cleanup);

  it('agrega un producto a la lista', () => {
    render(<ShoppingList />);
    fireEvent.change(screen.getByRole('textbox', { name: 'Producto' }), { target: { value: 'Tomates' } });
    fireEvent.click(screen.getByRole('button', { name: 'Añadir' }));
    expect(screen.getByText('Tomates')).toBeInTheDocument();
    expect(screen.getByText('1 pendiente')).toBeInTheDocument();
  });

  it('marca un producto como comprado y actualiza el contador', () => {
    render(<ShoppingList />);
    fireEvent.change(screen.getByRole('textbox', { name: 'Producto' }), { target: { value: 'Leche' } });
    fireEvent.click(screen.getByRole('button', { name: 'Añadir' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Leche' }));
    expect(screen.getByText('comprados').previousElementSibling).toHaveTextContent('1/1');
    expect(screen.getByText('0 pendientes')).toBeInTheDocument();
  });

  it('permite eliminar un producto', () => {
    render(<ShoppingList />);
    fireEvent.change(screen.getByRole('textbox', { name: 'Producto' }), { target: { value: 'Arroz' } });
    fireEvent.click(screen.getByRole('button', { name: 'Añadir' }));
    fireEvent.click(screen.getByRole('button', { name: 'Eliminar Arroz' }));
    expect(screen.getByText('Tu lista está vacía. Añade el primer producto.')).toBeInTheDocument();
  });
});