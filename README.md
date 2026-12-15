# Examen Final - Programación III

Sistema de administración de productos (NestJS + GraphQL + MongoDB y ReactJS) y ejercicio de lógica del teclado telefónico.

## Estructura

| Carpeta | Contenido | Rama |
| --- | --- | --- |
| `logica/` | Enunciado 1 | `Logica_1` |
| `backend/` | Enunciado 2 | `Backend_2` |
| `frontend/` | Enunciado 3 | `Frontend_3` |

Las ramas se integran en `develop`.

## Requisitos

- Node.js 22 o superior
- MongoDB local, en Docker o en Atlas

## Cómo ejecutar

### Lógica

```bash
node logica/teclado.js PERRO
node logica/teclado.js hola mundo
node logica/teclado.js
node --test logica/teclado.test.js
```

Salida:

```
Secuencia: 7 - 33 - 777 - 777 - 666
Total de pulsaciones: 12
```

### MongoDB

```bash
docker run -d --name mongo-tienda -p 27017:27017 mongo:8
```

Para usar otra base (por ejemplo Atlas), definir la variable `MONGO_URI`. Por defecto es `mongodb://localhost:27017/tienda`.

### Backend

```bash
cd backend
npm install
npm start
npm test
```

API en `http://localhost:3000/graphql` (abre GraphiQL en el navegador).

### Frontend

Con el backend levantado, en otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abrir `http://localhost:5173`.

## Operaciones GraphQL

```graphql
query {
  products { id name price stock }
}

query {
  product(id: 1) { id name price stock }
}

mutation {
  createProduct(input: { name: "Mouse", price: 10.5, stock: 3 }) { id name }
}

mutation {
  updateStock(id: 1, stock: 8) { id stock }
}
```

## Decisiones técnicas

### Lógica

Guardo las letras de cada tecla en un objeto. Para cada letra busco su tecla y la repito según la posición que ocupa. El total es la suma de todas las pulsaciones. Las letras repetidas se procesan una por una.

El enunciado dice "letras sin repetir", pero también pide procesar repetidas y usa `PERRO` de ejemplo, así que las acepto. Las mayúsculas se pasan a minúsculas. Se aceptan frases: los espacios se ignoran. No se aceptan números, símbolos, tildes ni ñ. Si se ejecuta sin argumentos, pide la palabra por consola.

### Patrón Repository

`ProductsService` tiene las reglas de negocio y depende de la clase abstracta `ProductsRepository`. La implementación con Mongoose está en `MongoProductsRepository` y se conecta en `products.module.ts`:

```ts
{ provide: ProductsRepository, useClass: MongoProductsRepository }
```

Si cambia la base de datos solo se escribe otro repositorio, el service no cambia. Por eso las pruebas usan un repositorio en memoria.

El `id` es numérico (lo pide el modelo), así que se genera con un contador en la colección `counters`.

### Patrón Strategy (explicación)

No está implementado porque el enunciado pide explicarlo. Cada política de descuento sería una clase con la misma interfaz:

```ts
interface DiscountStrategy {
  apply(price: number): number;
}

class NoDiscount implements DiscountStrategy {
  apply(price: number) {
    return price;
  }
}

class TenPercentDiscount implements DiscountStrategy {
  apply(price: number) {
    return price * 0.9;
  }
}

class TwentyPercentDiscount implements DiscountStrategy {
  apply(price: number) {
    return price * 0.8;
  }
}
```

El service recibe la estrategia y la usa sin saber cuál es:

```ts
getFinalPrice(product: Product, discount: DiscountStrategy) {
  return discount.apply(product.price);
}
```

Para agregar otro descuento se crea una clase nueva, sin tocar las existentes ni llenar el service de `if`.

### Frontend

- `hooks/useProducts.js` consume GraphQL con Apollo Client, usando `useState` y `useEffect`.
- `components/` solo muestra datos y maneja el formulario.
- El buscador y los filtros (todos, disponibles, agotados) actúan en el navegador sobre la lista ya cargada.
- Cada tarjeta suma o resta stock con la mutation `updateStock`; los botones se bloquean mientras guarda para no pisar cambios.

## Uso de Inteligencia Artificial

| Herramienta | Para qué se usó |
| --- | --- |
| Claude (Claude Code) | Generar el código de los tres enunciados y las pruebas, redactar este README y armar ramas y commits |
