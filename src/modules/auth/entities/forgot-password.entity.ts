import {
  Table,
  Column,
  Model,
  PrimaryKey,
  AllowNull,
  DataType,
  ForeignKey,
  Default,
} from "sequelize-typescript";
import { User } from "src/modules/user/entities/user.entity";

@Table({
  tableName: "forgot_passwords",
  timestamps: true,
  scopes: {
    active: { where: { isActive: true } },
  },
})
export class ForgotPassword extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column({
    type: DataType.UUID,
    field: "fkUserId",
  })
  userId: string;

  @AllowNull(false)
  @Column(DataType.TEXT)
  token: string;

  @AllowNull(false)
  @Column(DataType.DATE)
  expiredAt: Date;

  @Column(DataType.DATE)
  servedAt: Date;

  @AllowNull(false)
  @Column(DataType.DATE)
  createdAt: Date;

  @Column(DataType.DATE)
  updatedAt: Date;
}
