# Examen Final - Programación III

Sistema de administración de productos (NestJS + GraphQL + MongoDB y ReactJS) y ejercicio de lógica del teclado telefónico.

## Tecnologías

Node.js, NestJS, GraphQL (Apollo), MongoDB (Mongoose), React, Vite y Apollo Client.

## Arquitectura

```
React -> useProducts -> Apollo Client -> GraphQL -> Resolver -> Service -> Repository -> MongoDB
```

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

### Variables de entorno (opcionales)

| Variable | Dónde | Valor por defecto |
| --- | --- | --- |
| `MONGO_URI` | backend | `mongodb://localhost:27017/tienda` |
| `PORT` | backend | `3000` |
| `VITE_API_URL` | frontend | `http://localhost:3000/graphql` |

Si el puerto 3000 está ocupado (PowerShell, una terminal para cada uno):

```powershell
# en backend/
$env:PORT=3001; npm start

# en frontend/
$env:VITE_API_URL='http://localhost:3001/graphql'; npm run dev
```

El backend solo acepta pedidos del navegador desde `http://localhost:5173`.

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

## Funcionalidades

- **Lógica:** muestra la secuencia de teclas y el total de pulsaciones.
- **API:** listar productos, buscar por id, registrar y actualizar stock.
- **Interfaz:** listado, buscador por nombre, estado disponible o agotado, filtros con contadores, alta de productos, botones para sumar y restar stock, avisos de carga y error.

## Validaciones

| Regla | Mensaje |
| --- | --- |
| El nombre no puede estar vacío | `El nombre es obligatorio` |
| El precio no puede ser negativo | `El precio no puede ser negativo` |
| El stock no puede ser menor que cero | `El stock no puede ser menor que cero` |
| El producto tiene que existir | `No existe el producto con id N` |

Están en `ProductsService`. GraphQL además controla el tipo de cada dato.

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

## Control de versiones

Una rama por enunciado (`Logica_1`, `Backend_2`, `Frontend_3`) y otra para la documentación (`Readme`). Cada una se une a `develop` con `git merge --no-ff`, y `develop` pasa a `main` en la entrega. Los commits usan prefijos `feat`, `test`, `docs` y `chore`.

## Pruebas

- `node --test logica/teclado.test.js`: ejemplo `PERRO`, teclas de 3 y 4 letras, frases y entradas inválidas.
- `npm test` en `backend/`: alta, búsqueda, validaciones y actualización de stock con un repositorio en memoria.

## Uso de Inteligencia Artificial

| Herramienta | Para qué se usó |
| --- | --- |
| Claude (Claude Code) | Generar el código de los tres enunciados y las pruebas, rediseñar el frontend, cargar productos de ejemplo, redactar este README y armar ramas y commits |

Lo generado se verificó con las pruebas automáticas, con las operaciones GraphQL contra MongoDB y en el navegador (listado, buscador, filtro de agotados y botones de stock).
