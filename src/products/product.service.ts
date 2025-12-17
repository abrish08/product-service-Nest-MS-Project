import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import type { ModelCtor } from 'sequelize-typescript';
import { Product } from './product.model';
import { Category } from '../category/category.model';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product)
    private readonly productModel: ModelCtor<Product>,
    @InjectModel(Category)
    private readonly categoryModel: ModelCtor<Category>,
  ) {}

  async create(dto: CreateProductDto, ownerId: string): Promise<Product> {
    const category = await this.categoryModel.findByPk(dto.categoryId);
    if (!category) throw new NotFoundException('Category not found');

    const productData: Partial<Product> = { ...dto, ownerId };
    return this.productModel.create(productData as Product);
  }

  async findAll(): Promise<Product[]> {
    return this.productModel.findAll({ include: [Category] });
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findByPk(id, {
      include: [Category],
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async update(
    id: string,
    dto: UpdateProductDto,
    ownerId: string,
  ): Promise<Product> {
    const product = await this.findOne(id);
    if (product.ownerId !== ownerId)
      throw new ForbiddenException('Not authorized');
    return product.update(dto);
  }

  async remove(id: string, ownerId: string): Promise<void> {
    const product = await this.findOne(id);
    if (product.ownerId !== ownerId)
      throw new ForbiddenException('Not authorized');
    await product.destroy();
  }
}
