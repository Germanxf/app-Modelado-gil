import { useEffect, useState } from 'react';
import './NotesApp.css';

const STORAGE_KEY = 'quick-notes';
const categories = ['General', 'Compras', 'Pendientes', 'Ideas'];

function readNotes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function dateLabel(date) {
  return new Intl.DateTimeFormat('es-EC', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(date));
}

export default function NotesApp() {
  const [notes, setNotes] = useState(readNotes);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('General');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const visibleNotes = notes.filter((note) => `${note.title} ${note.body} ${note.category}`.toLowerCase().includes(search.trim().toLowerCase()));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  function addNote(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanBody = body.trim();
    if (!cleanTitle && !cleanBody) {
      setError('Escribe un título o algo para recordar.');
      return;
    }
    setNotes((current) => [{ id: `${Date.now()}-${current.length}`, title: cleanTitle || 'Sin título', body: cleanBody, category, createdAt: new Date().toISOString() }, ...current]);
    setTitle('');
    setBody('');
    setCategory('General');
    setError('');
  }

  function deleteNote(id) {
    setNotes((current) => current.filter((note) => note.id !== id));
  }

  return (
    <div className="notes-app">
      <header className="notes-header">
        <a className="notes-brand" href="/">Mis notas</a>
        <span>IDEAS, PENDIENTES Y RECORDATORIOS</span>
      </header>

      <main className="notes-main">
        <section className="notes-intro">
          <div>
            <p className="notes-kicker">TU ESPACIO PERSONAL</p>
            <h1>Notas</h1>
            <p className="notes-subtitle">Guarda lo que no quieres olvidar.</p>
          </div>
          <span className="notes-total">{notes.length} {notes.length === 1 ? 'nota' : 'notas'}</span>
        </section>

        <form className="note-form" onSubmit={addNote}>
          <div className="form-topline">
            <label className="visually-hidden" htmlFor="note-title">Título</label>
            <input id="note-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Título de la nota" autoComplete="off" />
            <label className="visually-hidden" htmlFor="note-category">Categoría</label>
            <select id="note-category" value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <label className="visually-hidden" htmlFor="note-body">Texto de la nota</label>
          <textarea id="note-body" value={body} onChange={(event) => setBody(event.target.value)} placeholder="Escribe una nota... Puedes anotar compras, ideas o pendientes." rows="3" />
          <div className="form-bottomline">
            {error ? <span className="note-error" role="alert">{error}</span> : <span className="form-hint">Tus notas se guardan en este dispositivo.</span>}
            <button type="submit">Guardar nota <span aria-hidden="true">+</span></button>
          </div>
        </form>

        <section className="saved-notes" aria-labelledby="saved-notes-title">
          <div className="saved-heading">
            <h2 id="saved-notes-title">Guardadas</h2>
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <span className="visually-hidden">Buscar notas</span>
              <input aria-label="Buscar notas" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar" />
            </label>
          </div>

          {visibleNotes.length === 0 ? (
            <p className="empty-notes">{search ? 'No hay notas que coincidan con la búsqueda.' : 'Todavía no hay notas. Escribe la primera arriba.'}</p>
          ) : (
            <div className="notes-grid">
              {visibleNotes.map((note) => (
                <article className="note-card" key={note.id}>
                  <div className="note-card-top">
                    <span className={`category-label category-${note.category.toLowerCase()}`}>{note.category}</span>
                    <button className="delete-note" type="button" onClick={() => deleteNote(note.id)} aria-label={`Eliminar nota ${note.title}`} title="Eliminar nota">×</button>
                  </div>
                  <h3>{note.title}</h3>
                  {note.body && <p className="note-text">{note.body}</p>}
                  <time dateTime={note.createdAt}>{dateLabel(note.createdAt)}</time>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="notes-footer"><span>Notas simples, a tu manera.</span><span>Se guardan en este dispositivo</span></footer>
      </main>
    </div>
  );
}