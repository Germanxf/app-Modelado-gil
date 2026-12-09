import { useEffect, useState } from 'react';
import './ReleaseLog.css';

const KEY = 'release-log-state';
const initial = {
  active: 'r12', stable: 'r11', releases: [
    { id: 'r12', version: '1.2.0', summary: 'Mejoras en el rendimiento de inicio', date: '2026-11-26T14:20:00.000Z' },
    { id: 'r11', version: '1.1.0', summary: 'Validación de datos del formulario', date: '2026-11-18T10:15:00.000Z' },
    { id: 'r10', version: '1.0.0', summary: 'Primera versión disponible', date: '2026-11-05T16:40:00.000Z' }
  ]
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved?.releases?.length && saved.active && saved.stable ? saved : initial;
  } catch { return initial; }
}

function dateLabel(date) {
  return new Intl.DateTimeFormat('es-EC', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date));
}

export default function ReleaseLog() {
  const [state, setState] = useState(loadState);
  const [version, setVersion] = useState('');
  const [summary, setSummary] = useState('');
  const [notice, setNotice] = useState('');
  const current = state.releases.find((item) => item.id === state.active);
  const stable = state.releases.find((item) => item.id === state.stable);

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(state)), [state]);

  function addRelease(event) {
    event.preventDefault();
    const cleanVersion = version.trim().replace(/^v/i, '');
    const cleanSummary = summary.trim();
    if (!cleanVersion || !cleanSummary) return setNotice('Completa la versión y el resumen del cambio.');
    if (state.releases.some((item) => item.version.toLowerCase() === cleanVersion.toLowerCase())) {
      return setNotice('Esa versión ya está registrada. Usa un número distinto.');
    }
    const release = { id: `r${Date.now()}`, version: cleanVersion, summary: cleanSummary, date: new Date().toISOString() };
    setState((value) => ({ ...value, active: release.id, releases: [release, ...value.releases] }));
    setVersion('');
    setSummary('');
    setNotice(`Versión ${cleanVersion} registrada como activa.`);
  }

  function rollback() {
    if (!stable || stable.id === state.active) return;
    setState((value) => ({ ...value, active: value.stable }));
    setNotice(`Se restauró la versión ${stable.version}.`);
  }

  return (
    <div className="release-app">
      <header className="topbar"><a className="brand" href="/" aria-label="Release Log, inicio"><span className="brand-symbol">R</span> Release Log</a><span className="environment-label"><i /> Registro del proyecto</span></header>
      <main className="page-content">
        <div className="page-heading"><div><p className="overline">ENTREGAS / CONTROL DE VERSIONES</p><h1>Despliegues</h1><p className="page-description">Registra versiones y vuelve a la última versión estable cuando sea necesario.</p></div><span className="release-count">{state.releases.length} versiones</span></div>
        <section className="current-release" aria-label="Versión actual y estable">
          <div className="current-item"><span className="current-label"><i className="live-dot" /> En producción</span><strong>v{current?.version}</strong><span>{current?.summary}</span></div>
          <div className="current-divider" />
          <div className="current-item"><span className="current-label"><i className="stable-dot" /> Última estable</span><strong>v{stable?.version}</strong><span>{stable?.summary}</span></div>
          <button className="rollback-button" type="button" onClick={rollback} disabled={!stable || stable.id === state.active}><span aria-hidden="true">↶</span> Restaurar estable</button>
        </section>
        <div className="workspace-grid">
          <section aria-labelledby="new-release-title">
            <div className="section-title"><span className="section-number">01</span><div><h2 id="new-release-title">Registrar versión</h2><p>Añade el cambio que se publicó.</p></div></div>
            <form className="release-form" onSubmit={addRelease}>
              <label htmlFor="release-version">Versión</label><div className="version-field"><span>v</span><input id="release-version" value={version} onChange={(event) => setVersion(event.target.value)} placeholder="1.3.0" /></div>
              <label htmlFor="release-summary">Resumen del cambio</label><textarea id="release-summary" value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="Describe brevemente esta versión" rows="3" />
              <button className="submit-button" type="submit">Registrar despliegue <span aria-hidden="true">→</span></button>
              {notice && <p className="form-message" role="status">{notice}</p>}
            </form>
          </section>
          <section aria-labelledby="history-title">
            <div className="section-title"><span className="section-number">02</span><div><h2 id="history-title">Historial</h2><p>Versiones registradas, de la más reciente a la anterior.</p></div></div>
            <div className="release-list">{state.releases.map((release) => {
              const isActive = release.id === state.active;
              const isStable = release.id === state.stable;
              return <article className="release-row" key={release.id}>
                <i className={`release-marker ${isActive ? 'marker-live' : isStable ? 'marker-stable' : ''}`} />
                <div className="release-info"><div className="release-version-line"><strong>v{release.version}</strong>{isActive && <span className="release-tag tag-live">Activa</span>}{isStable && <span className="release-tag tag-stable">Estable</span>}</div><span className="release-summary">{release.summary}</span><time dateTime={release.date}>{dateLabel(release.date)}</time></div>
                {isActive && !isStable && <button className="stable-button" type="button" onClick={() => { setState((value) => ({ ...value, stable: release.id })); setNotice('La versión activa quedó marcada como estable.'); }}>Marcar estable</button>}
              </article>;
            })}</div>
          </section>
        </div>
        <footer className="page-footer"><span>Modelado Ágil · IS-505</span><span>Los cambios se guardan en este navegador</span></footer>
      </main>
    </div>
  );
}