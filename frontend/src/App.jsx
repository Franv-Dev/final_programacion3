import { useState } from 'react';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import SearchBar from './components/SearchBar';
import { useProducts } from './hooks/useProducts';

export default function App() {
  const { products, loading, error, addProduct } = useProducts();
  const [search, setSearch] = useState('');

  const filtered = products.filter((product) =>
    product.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <main>
      <h1>Productos de la tienda</h1>
      <ProductForm onSubmit={addProduct} />
      <SearchBar value={search} onChange={setSearch} />
      {loading && <p>Cargando productos...</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && <ProductList products={filtered} />}
    </main>
  );
}
