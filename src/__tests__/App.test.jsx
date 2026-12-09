import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ReleaseLog from '../ReleaseLog.jsx';

describe('Registro de despliegues', () => {
  beforeEach(() => localStorage.clear());
  afterEach(cleanup);

  it('registra una versión nueva como activa', () => {
    render(<ReleaseLog />);
    fireEvent.change(screen.getByLabelText('Versión'), { target: { value: '1.3.0' } });
    fireEvent.change(screen.getByLabelText('Resumen del cambio'), { target: { value: 'Ajuste de seguridad' } });
    fireEvent.click(screen.getByRole('button', { name: /Registrar despliegue/i }));
    expect(screen.getAllByText('v1.3.0')).toHaveLength(2);
    expect(screen.getAllByText('Ajuste de seguridad')).toHaveLength(2);
    expect(screen.getByText('Versión 1.3.0 registrada como activa.')).toBeInTheDocument();
  });

  it('rechaza una versión duplicada', () => {
    render(<ReleaseLog />);
    fireEvent.change(screen.getByLabelText('Versión'), { target: { value: '1.2.0' } });
    fireEvent.change(screen.getByLabelText('Resumen del cambio'), { target: { value: 'Cambio duplicado' } });
    fireEvent.click(screen.getByRole('button', { name: /Registrar despliegue/i }));
    expect(screen.getByText('Esa versión ya está registrada. Usa un número distinto.')).toBeInTheDocument();
    expect(screen.getAllByText('v1.2.0')).toHaveLength(2);
    expect(screen.getByLabelText('Resumen del cambio')).toHaveValue('Cambio duplicado');
  });

  it('restaura la última versión estable', () => {
    render(<ReleaseLog />);
    fireEvent.click(screen.getByRole('button', { name: /Restaurar estable/i }));
    expect(screen.getByText('Se restauró la versión 1.1.0.')).toBeInTheDocument();
    expect(screen.getByText('En producción').parentElement).toHaveTextContent('v1.1.0');
  });
});