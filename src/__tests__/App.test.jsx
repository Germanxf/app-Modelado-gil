import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import Monitor from '../Monitor.jsx';

describe('Monitor de estado del servicio', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn((path) => Promise.resolve({
      ok: true,
      json: () => Promise.resolve(path === '/health'
        ? { status: 'UP', framework: 'Express + React + Vite' }
        : { uptime: 82, platform: 'win32', arch: 'x64', cpus: 8, memoryMB: 91, port: 8080 })
    })));
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('muestra el estado sano y las métricas del servidor', async () => {
    render(<Monitor />);
    expect(await screen.findByText('Operativo')).toBeInTheDocument();
    expect(screen.getByText('82s')).toBeInTheDocument();
    expect(screen.getAllByText('Disponible')).toHaveLength(2);
  });

  it('informa el error cuando falla la comprobación de salud', async () => {
    vi.stubGlobal('fetch', vi.fn((path) => path === '/health'
      ? Promise.resolve({ ok: false, status: 503 })
      : Promise.resolve({ ok: true, json: () => Promise.resolve({ uptime: 3, platform: 'linux', arch: 'x64', cpus: 2, memoryMB: 40, port: 8080 }) })));
    render(<Monitor />);
    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 503');
    expect(screen.getByText('No disponible')).toBeInTheDocument();
  });

  it('vuelve a consultar los endpoints al actualizar', async () => {
    render(<Monitor />);
    await screen.findByText('Operativo');
    fireEvent.click(screen.getByRole('button', { name: 'Actualizar estado' }));
    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(4));
  });
});