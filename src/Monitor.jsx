import { useCallback, useEffect, useState } from 'react';
import './Monitor.css';

const VERSION = '1.1.0';

async function requestJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`El servidor respondió HTTP ${response.status}`);
  return response.json();
}

function Metric({ label, value, detail }) {
  return (
    <article className="metric">
      <span className="metric-label">{label}</span>
      <strong className="metric-value">{value}</strong>
      <span className="metric-detail">{detail}</span>
    </article>
  );
}

export default function Monitor() {
  const [health, setHealth] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [healthError, setHealthError] = useState('');
  const [metricsError, setMetricsError] = useState('');
  const [loading, setLoading] = useState(true);
  const [checkedAt, setCheckedAt] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    const [healthResult, metricsResult] = await Promise.allSettled([
      requestJson('/health'),
      requestJson('/api/metrics')
    ]);

    if (healthResult.status === 'fulfilled') {
      setHealth(healthResult.value);
      setHealthError('');
    } else {
      setHealth(null);
      setHealthError(healthResult.reason.message || 'No se pudo consultar el servicio.');
    }

    if (metricsResult.status === 'fulfilled') {
      setMetrics(metricsResult.value);
      setMetricsError('');
    } else {
      setMetrics(null);
      setMetricsError(metricsResult.reason.message || 'No se pudieron consultar las métricas.');
    }

    setCheckedAt(new Date());
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const isHealthy = health?.status === 'UP';
  const checkedTime = checkedAt
    ? checkedAt.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    : 'Pendiente';

  return (
    <div className="monitor-app">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Pulso, inicio">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>PULSO<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-meta">
          <span className="environment"><span className="environment-dot" /> Entorno local</span>
          <span className="version">v{VERSION}</span>
        </div>
      </header>

      <main className="dashboard">
        <section className={`service-banner ${isHealthy ? 'is-healthy' : healthError ? 'is-down' : 'is-pending'}`} aria-live="polite">
          <div className="service-copy">
            <p className="eyebrow">OBSERVABILIDAD / SERVICIO PRINCIPAL</p>
            <h1>Estado del servicio</h1>
            <p className="service-subtitle">API de la aplicación · comprobación HTTP en tiempo real</p>
          </div>
          <div className="service-status">
            <span className="status-indicator" />
            <div>
              <strong>{loading && !checkedAt ? 'Verificando' : isHealthy ? 'Operativo' : 'No disponible'}</strong>
              <span>{loading ? 'Actualizando estado' : `Última comprobación ${checkedTime}`}</span>
            </div>
            <button className="refresh-button" type="button" onClick={refresh} disabled={loading} aria-label="Actualizar estado">
              <span aria-hidden="true">↻</span><span>{loading ? 'Consultando' : 'Actualizar'}</span>
            </button>
          </div>
        </section>

        {healthError && (
          <div className="error-notice" role="alert">
            <strong>No se pudo verificar el servicio</strong>
            <span>{healthError}. Comprueba que el servidor esté activo y vuelve a intentar.</span>
          </div>
        )}

        <section className="section-block" aria-labelledby="summary-title">
          <div className="section-heading">
            <div><p className="eyebrow">RESUMEN</p><h2 id="summary-title">Señales del sistema</h2></div>
            <span className="live-label"><span /> ACTUALIZACIÓN MANUAL</span>
          </div>
          <div className="metrics-grid">
            <Metric label="Tiempo activo" value={metrics ? `${metrics.uptime}s` : '--'} detail="Desde el último inicio" />
            <Metric label="Procesador" value={metrics ? `${metrics.cpus} núcleos` : '--'} detail={metrics?.platform || 'Plataforma pendiente'} />
            <Metric label="Memoria del proceso" value={metrics ? `${metrics.memoryMB} MB` : '--'} detail="Uso residente del servidor" />
            <Metric label="Puerto de servicio" value={metrics ? metrics.port : '--'} detail="Conexión HTTP" />
          </div>
          {metricsError && <p className="metrics-error" role="status">Métricas no disponibles: {metricsError}</p>}
        </section>

        <section className="section-block checks-section" aria-labelledby="checks-title">
          <div className="section-heading">
            <div><p className="eyebrow">DIAGNÓSTICO</p><h2 id="checks-title">Comprobaciones</h2></div>
            <span className="check-count">02 ENDPOINTS</span>
          </div>
          <div className="check-table" role="table" aria-label="Comprobaciones de los endpoints">
            <div className="check-row check-head" role="row">
              <span role="columnheader">Recurso</span><span role="columnheader">Resultado</span><span role="columnheader">Detalle</span>
            </div>
            <div className="check-row" role="row">
              <span className="endpoint-name" role="cell"><code>GET</code> /health</span>
              <span role="cell"><span className={`check-pill ${health ? 'check-ok' : healthError ? 'check-fail' : 'check-wait'}`}>{health ? 'Disponible' : healthError ? 'Error' : 'Verificando'}</span></span>
              <span className="check-detail" role="cell">{health?.framework || healthError || 'Comprobación de salud del servicio'}</span>
            </div>
            <div className="check-row" role="row">
              <span className="endpoint-name" role="cell"><code>GET</code> /api/metrics</span>
              <span role="cell"><span className={`check-pill ${metrics ? 'check-ok' : metricsError ? 'check-fail' : 'check-wait'}`}>{metrics ? 'Disponible' : metricsError ? 'Error' : 'Verificando'}</span></span>
              <span className="check-detail" role="cell">{metrics ? `Respuesta recibida · ${metrics.arch}` : metricsError || 'Lectura de métricas del proceso'}</span>
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>Práctica DevOps · IS-505 · 2026-2</span>
          <span>Último resultado: {health ? health.status : healthError ? 'FALLO' : 'PENDIENTE'}</span>
        </footer>
      </main>
    </div>
  );
}