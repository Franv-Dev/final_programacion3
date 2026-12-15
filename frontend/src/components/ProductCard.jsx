import { useState } from 'react';

export default function ProductCard({ product, onUpdateStock }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const disponible = product.stock > 0;

  async function changeStock(cantidad) {
    setSaving(true);
    setError('');
    try {
      await onUpdateStock(product.id, product.stock + cantidad);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <li className={disponible ? 'card' : 'card card-agotado'}>
      <span className={disponible ? 'badge disponible' : 'badge agotado'}>
        {disponible ? 'Disponible' : 'Agotado'}
      </span>
      <h3>{product.name}</h3>
      <p className="price">
        {product.price.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' })}
      </p>
      <div className="stock">
        <button
          type="button"
          onClick={() => changeStock(-1)}
          disabled={saving || !disponible}
          aria-label={`Restar stock de ${product.name}`}
        >
          −
        </button>
        <span>Stock: {product.stock}</span>
        <button
          type="button"
          onClick={() => changeStock(1)}
          disabled={saving}
          aria-label={`Sumar stock de ${product.name}`}
        >
          +
        </button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </li>
  );
}
