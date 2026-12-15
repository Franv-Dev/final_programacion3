import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductInput } from './dto/create-product.input';
import { Product } from './product.model';
import { ProductsRepository } from './repository/products.repository';

@Injectable()
export class ProductsService {
  constructor(private readonly repository: ProductsRepository) {}

  findAll(): Promise<Product[]> {
    return this.repository.findAll();
  }

  async findOne(id: number): Promise<Product> {
    return this.ensureExists(await this.repository.findById(id), id);
  }

  async create(input: CreateProductInput): Promise<Product> {
    const name = input.name.trim();
    if (!name) {
      throw new BadRequestException('El nombre es obligatorio');
    }
    if (input.price < 0) {
      throw new BadRequestException('El precio no puede ser negativo');
    }
    this.validateStock(input.stock);

    return this.repository.create({ ...input, name });
  }

  async updateStock(id: number, stock: number): Promise<Product> {
    this.validateStock(stock);
    return this.ensureExists(await this.repository.updateStock(id, stock), id);
  }

  private validateStock(stock: number) {
    if (stock < 0) {
      throw new BadRequestException('El stock no puede ser menor que cero');
    }
  }

  private ensureExists(product: Product | null, id: number): Product {
    if (!product) {
      throw new NotFoundException(`No existe el producto con id ${id}`);
    }
    return product;
  }
}
