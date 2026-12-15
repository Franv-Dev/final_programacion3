import { useEffect, useState } from 'react';
import { client } from '../api/apolloClient';
import { CREATE_PRODUCT, GET_PRODUCTS, UPDATE_STOCK } from '../api/productQueries';

// Toda la comunicacion con el backend queda aca, los componentes solo muestran datos
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    client
      .query({ query: GET_PRODUCTS, fetchPolicy: 'no-cache' })
      .then(({ data }) => setProducts(data.products))
      .catch(() => setError('No se pudieron cargar los productos. Revisá que el backend esté levantado.'))
      .finally(() => setLoading(false));
  }, []);

  async function addProduct(input) {
    const { data } = await client.mutate({
      mutation: CREATE_PRODUCT,
      variables: { input },
      fetchPolicy: 'no-cache',
    });
    setProducts((actuales) => [...actuales, data.createProduct]);
  }

  async function updateStock(id, stock) {
    const { data } = await client.mutate({
      mutation: UPDATE_STOCK,
      variables: { id, stock },
      fetchPolicy: 'no-cache',
    });
    setProducts((actuales) =>
      actuales.map((p) => (p.id === id ? { ...p, stock: data.updateStock.stock } : p)),
    );
  }

  return { products, loading, error, addProduct, updateStock };
}
