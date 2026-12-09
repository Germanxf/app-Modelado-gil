import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import NotesApp from '../NotesApp.jsx';

describe('Notas', () => {
  beforeEach(() => localStorage.clear());
  afterEach(cleanup);

  it('guarda una nota con título, texto y categoría', () => {
    render(<NotesApp />);
    fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Compras' } });
    fireEvent.change(screen.getByLabelText('Texto de la nota'), { target: { value: 'Leche y pan' } });
    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: 'Compras' } });
    fireEvent.click(screen.getByRole('button', { name: /Guardar nota/i }));
    expect(screen.getByRole('heading', { name: 'Compras' })).toBeInTheDocument();
    expect(screen.getByText('Leche y pan')).toBeInTheDocument();
    expect(screen.getByText('Compras', { selector: 'span' })).toBeInTheDocument();
  });

  it('filtra notas por palabras del contenido', () => {
    render(<NotesApp />);
    fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Idea' } });
    fireEvent.change(screen.getByLabelText('Texto de la nota'), { target: { value: 'Regar las plantas' } });
    fireEvent.click(screen.getByRole('button', { name: /Guardar nota/i }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Buscar notas' }), { target: { value: 'plantas' } });
    expect(screen.getByText('Idea')).toBeInTheDocument();
    fireEvent.change(screen.getByRole('textbox', { name: 'Buscar notas' }), { target: { value: 'receta' } });
    expect(screen.getByText('No hay notas que coincidan con la búsqueda.')).toBeInTheDocument();
  });

  it('muestra un error al guardar una nota vacía', () => {
    render(<NotesApp />);
    fireEvent.click(screen.getByRole('button', { name: /Guardar nota/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Escribe un título o algo para recordar.');
    expect(screen.getByText('0 notas')).toBeInTheDocument();
  });

  it('permite eliminar una nota', () => {
    render(<NotesApp />);
    fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Recordatorio' } });
    fireEvent.click(screen.getByRole('button', { name: /Guardar nota/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Eliminar nota Recordatorio' }));
    expect(screen.getByText('Todavía no hay notas. Escribe la primera arriba.')).toBeInTheDocument();
  });
});
