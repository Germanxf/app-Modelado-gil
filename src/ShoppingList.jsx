import { useEffect, useState } from 'react';
import './ShoppingList.css';

const STORAGE_KEY = 'shopping-list-items';

function readItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function ShoppingList() {
  const [items, setItems] = useState(readItems);
  const [product, setProduct] = useState('');
  const [error, setError] = useState('');
  const boughtCount = items.filter((item) => item.bought).length;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function addProduct(event) {
    event.preventDefault();
    const name = product.trim();
    if (!name) {
      setError('Escribe el nombre de un producto.');
      return;
    }
    setItems((current) => [...current, { id: Date.now(), name, bought: false }]);
    setProduct('');
    setError('');
  }

  function toggleProduct(id) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, bought: !item.bought } : item));
  }

  function removeProduct(id) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  function clearBought() {
    setItems((current) => current.filter((item) => !item.bought));
  }

  return (
    <div className="shopping-page">
      <header className="site-header">
        <a className="site-name" href="/">Mi lista</a>
        <span>LISTA DE COMPRAS</span>
      </header>

      <main className="list-main">
        <div className="list-heading">
          <div>
            <p className="list-date">PARA ESTA SEMANA</p>
            <h1>Lista del súper</h1>
            <p className="list-subtitle">Anota lo que hace falta en casa.</p>
          </div>
          <div className="progress-count" aria-live="polite">
            <strong>{boughtCount}<span>/{items.length}</span></strong>
            <span>comprados</span>
          </div>
        </div>

        <form className="add-form" onSubmit={addProduct}>
          <label className="visually-hidden" htmlFor="product-name">Producto</label>
          <input
            id="product-name"
            value={product}
            onChange={(event) => setProduct(event.target.value)}
            placeholder="¿Qué necesitas comprar?"
            autoComplete="off"
          />
          <button type="submit">Añadir</button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}

        <section className="items-section" aria-labelledby="items-title">
          <div className="items-heading">
            <h2 id="items-title">Productos</h2>
            {boughtCount > 0 && <button className="clear-button" type="button" onClick={clearBought}>Quitar comprados</button>}
          </div>
          {items.length === 0 ? (
            <p className="empty-message">Tu lista está vacía. Añade el primer producto.</p>
          ) : (
            <ul className="product-list">
              {items.map((item) => (
                <li className={`product-row ${item.bought ? 'is-bought' : ''}`} key={item.id}>
                  <label className="product-label">
                    <input type="checkbox" checked={item.bought} onChange={() => toggleProduct(item.id)} />
                    <span className="checkmark" aria-hidden="true" />
                    <span className="product-name">{item.name}</span>
                  </label>
                  <button className="remove-button" type="button" onClick={() => removeProduct(item.id)} aria-label={`Eliminar ${item.name}`} title="Eliminar producto">×</button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="list-footer">
          <span>{items.length - boughtCount} {items.length - boughtCount === 1 ? 'pendiente' : 'pendientes'}</span>
          <span>Se guarda en este dispositivo</span>
        </footer>
      </main>
    </div>
  );
}