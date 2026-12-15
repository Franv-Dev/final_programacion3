import { Injectable } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Connection, Model } from 'mongoose';
import { CreateProductInput } from '../dto/create-product.input';
import { Product } from '../product.model';
import { ProductDocument } from './product.schema';
import { ProductsRepository } from './products.repository';

@Injectable()
export class MongoProductsRepository extends ProductsRepository {
  constructor(
    @InjectModel(ProductDocument.name) private readonly model: Model<ProductDocument>,
    @InjectConnection() private readonly connection: Connection,
  ) {
    super();
  }

  findAll(): Promise<Product[]> {
    return this.model.find().sort({ id: 1 }).lean();
  }

  findById(id: number): Promise<Product | null> {
    return this.model.findOne({ id }).lean();
  }

  async create(data: CreateProductInput): Promise<Product> {
    const id = await this.nextId();
    const created = await this.model.create({ ...data, id });
    return created.toObject();
  }

  updateStock(id: number, stock: number): Promise<Product | null> {
    return this.model.findOneAndUpdate({ id }, { stock }, { new: true }).lean();
  }

  // Mongo no tiene ids autoincrementales, los llevo en una coleccion aparte.
  // $inc es atomico, asi dos altas a la vez no repiten id.
  private async nextId(): Promise<number> {
    const counter = await this.connection
      .collection<{ _id: string; seq: number }>('counters')
      .findOneAndUpdate(
        { _id: 'products' },
        { $inc: { seq: 1 } },
        { upsert: true, returnDocument: 'after' },
      );
    return counter!.seq;
  }
}
