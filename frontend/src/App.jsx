import { useState } from 'react';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import SearchBar from './components/SearchBar';
import StockFilter from './components/StockFilter';
import { useProducts } from './hooks/useProducts';

export default function App() {
  const { products, loading, error, addProduct, updateStock } = useProducts();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('todos');

  const filtered = products.filter((product) => {
    const coincide = product.name.toLowerCase().includes(search.trim().toLowerCase());
    if (filter === 'disponibles') return coincide && product.stock > 0;
    if (filter === 'agotados') return coincide && product.stock === 0;
    return coincide;
  });

  return (
    <>
      <header>
        <h1>Productos de la tienda</h1>
        <p>Administrá tu catálogo y el stock</p>
      </header>
      <main>
        <aside>
          <ProductForm onSubmit={addProduct} />
        </aside>
        <section>
          <StockFilter products={products} value={filter} onChange={setFilter} />
          <SearchBar value={search} onChange={setSearch} />
          {loading && <div className="spinner" role="status" aria-label="Cargando productos" />}
          {error && <p className="error" role="alert">{error}</p>}
          {!loading && !error && <ProductList products={filtered} onUpdateStock={updateStock} />}
        </section>
      </main>
    </>
  );
}
