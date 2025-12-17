// src/products/product.module.ts
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { JwtModule } from '@nestjs/jwt';
import { Product } from './product.model';
import { Category } from '../category/category.model';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { JwtAuthGuard } from '../auth/jwt.guard';

@Module({
  imports: [
    SequelizeModule.forFeature([Product, Category]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'SUPER_SECRET_KEY',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [ProductService, JwtAuthGuard],
  controllers: [ProductController],
})
export class ProductModule {}
