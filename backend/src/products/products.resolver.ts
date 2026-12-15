import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CreateProductInput } from './dto/create-product.input';
import { Product } from './product.model';
import { ProductsService } from './products.service';

@Resolver(() => Product)
export class ProductsResolver {
  constructor(private readonly service: ProductsService) {}

  @Query(() => [Product])
  products() {
    return this.service.findAll();
  }

  @Query(() => Product)
  product(@Args('id', { type: () => Int }) id: number) {
    return this.service.findOne(id);
  }

  @Mutation(() => Product)
  createProduct(@Args('input') input: CreateProductInput) {
    return this.service.create(input);
  }

  @Mutation(() => Product)
  updateStock(
    @Args('id', { type: () => Int }) id: number,
    @Args('stock', { type: () => Int }) stock: number,
  ) {
    return this.service.updateStock(id, stock);
  }
}
