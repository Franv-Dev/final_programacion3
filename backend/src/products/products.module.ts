import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsResolver } from './products.resolver';
import { ProductsService } from './products.service';
import { MongoProductsRepository } from './repository/mongo-products.repository';
import { ProductDocument, ProductSchema } from './repository/product.schema';
import { ProductsRepository } from './repository/products.repository';

@Module({
  imports: [MongooseModule.forFeature([{ name: ProductDocument.name, schema: ProductSchema }])],
  providers: [
    ProductsResolver,
    ProductsService,
    { provide: ProductsRepository, useClass: MongoProductsRepository },
  ],
})
export class ProductsModule {}
