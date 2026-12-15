export default function ProductList({ products }) {
  if (products.length === 0) {
    return <p>No hay productos para mostrar.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id}>
            <td>{product.name}</td>
            <td>${product.price.toFixed(2)}</td>
            <td>{product.stock}</td>
            <td>
              <span className={product.stock > 0 ? 'badge disponible' : 'badge agotado'}>
                {product.stock > 0 ? 'Disponible' : 'Agotado'}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
