import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
} from 'sequelize-typescript';
import { Category } from '../category/category.model';

@Table({ tableName: 'products', paranoid: true })
export class Product extends Model<Product> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({ allowNull: false })
  declare name: string;

  @Column(DataType.TEXT)
  declare description?: string;

  @Column({ allowNull: false })
  declare price: number;

  @Column({ allowNull: false })
  declare ownerId: string; // comes from JWT

  @ForeignKey(() => Category)
  @Column({ type: DataType.UUID, allowNull: false })
  declare categoryId: string;

  @BelongsTo(() => Category)
  declare category: Category;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date;
}
