import { useState } from 'react';

const VACIO = { name: '', price: '', stock: '' };

export default function ProductForm({ onSubmit }) {
  const [form, setForm] = useState(VACIO);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSending(true);
    try {
      await onSubmit({ name: form.name, price: Number(form.price), stock: Number(form.stock) });
      setForm(VACIO);
      setSuccess(`"${form.name.trim()}" se registró correctamente`);
    } catch (err) {
      // el mensaje viene de las validaciones del backend
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Nuevo producto</h2>
      <label>
        Nombre
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        Precio
        <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required />
      </label>
      <label>
        Stock
        <input name="stock" type="number" min="0" step="1" value={form.stock} onChange={handleChange} required />
      </label>
      <button disabled={sending}>{sending ? 'Guardando...' : 'Registrar'}</button>
      {error && <p className="error" role="alert">{error}</p>}
      {success && <p className="success" role="status">{success}</p>}
    </form>
  );
}
