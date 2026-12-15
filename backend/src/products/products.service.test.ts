import { test } from 'node:test';
import assert from 'node:assert';
import { ProductsService } from './products.service';
import { Product } from './product.model';
import { ProductsRepository } from './repository/products.repository';

// Repositorio en memoria: gracias al patron Repository pruebo sin Mongo
function crearService() {
  const products: Product[] = [];
  const repository: ProductsRepository = {
    findAll: async () => products,
    findById: async (id) => products.find((p) => p.id === id) ?? null,
    create: async (data) => {
      const product = { id: products.length + 1, ...data };
      products.push(product);
      return product;
    },
    updateStock: async (id, stock) => {
      const product = products.find((p) => p.id === id);
      return product ? Object.assign(product, { stock }) : null;
    },
  };
  return new ProductsService(repository);
}

test('registra un producto y lo busca por id', async () => {
  const service = crearService();
  const creado = await service.create({ name: ' Mouse ', price: 100, stock: 5 });
  assert.strictEqual(creado.name, 'Mouse');
  assert.deepStrictEqual(await service.findOne(creado.id), creado);
});

test('rechaza precio negativo, stock negativo y nombre vacio', async () => {
  const service = crearService();
  await assert.rejects(service.create({ name: 'A', price: -1, stock: 0 }), /precio/);
  await assert.rejects(service.create({ name: 'A', price: 1, stock: -1 }), /stock/);
  await assert.rejects(service.create({ name: '  ', price: 1, stock: 0 }), /nombre/);
  assert.strictEqual((await service.findAll()).length, 0);
});

test('actualiza el stock y avisa si el producto no existe', async () => {
  const service = crearService();
  const { id } = await service.create({ name: 'Teclado', price: 10, stock: 1 });
  assert.strictEqual((await service.updateStock(id, 0)).stock, 0);
  await assert.rejects(service.updateStock(id, -5), /stock/);
  await assert.rejects(service.updateStock(99, 1), /No existe/);
});
