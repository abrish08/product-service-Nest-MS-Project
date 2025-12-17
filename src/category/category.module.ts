import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Category } from './category.model';

@Module({
  imports: [SequelizeModule.forFeature([Category])],
  exports: [SequelizeModule], // so other modules can import it
})
export class CategoryModule {}
