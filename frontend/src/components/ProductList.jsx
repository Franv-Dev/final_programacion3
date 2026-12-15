import ProductCard from './ProductCard';

export default function ProductList({ products, onUpdateStock }) {
  if (products.length === 0) {
    return <p className="empty">No hay productos para mostrar.</p>;
  }

  return (
    <ul className="grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onUpdateStock={onUpdateStock} />
      ))}
    </ul>
  );
}
