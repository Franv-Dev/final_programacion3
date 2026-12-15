import { CreateProductInput } from '../dto/create-product.input';
import { Product } from '../product.model';

// El service depende de esta clase y no de Mongo (patron Repository)
export abstract class ProductsRepository {
  abstract findAll(): Promise<Product[]>;
  abstract findById(id: number): Promise<Product | null>;
  abstract create(data: CreateProductInput): Promise<Product>;
  abstract updateStock(id: number, stock: number): Promise<Product | null>;
}
