import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { JwtAuthGuard, JwtPayload } from '../auth/jwt.guard';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import type { Request } from 'express';

// Typed request with JWT payload
interface AuthRequest extends Request {
  user: JwtPayload;
}

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  // Create a product (requires authentication)
  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() dto: CreateProductDto, @Req() req: AuthRequest) {
    return this.productService.create(dto, req.user.sub);
  }

  // Get all products (public)
  @Get()
  async findAll() {
    return this.productService.findAll();
  }

  // Get a single product by ID (public)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.productService.findOne(id);
  }

  // Update a product (requires authentication)
  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
    @Req() req: AuthRequest,
  ) {
    return this.productService.update(id, dto, req.user.sub);
  }

  // Delete a product (requires authentication)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: AuthRequest) {
    return this.productService.remove(id, req.user.sub);
  }
}
