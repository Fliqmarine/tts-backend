import { Column, DataType, Model, Table } from 'sequelize-typescript';


@Table({ tableName: 'users' })
export class User extends Model {
    
  @Column({ type: DataType.STRING, allowNull: false })
  declare name: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare email: string;

  @Column({ type: DataType.STRING, allowNull: true })
  declare phone: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare password: string;

  @Column({ type: DataType.STRING, allowNull: true })
  declare role: string;

  @Column({ type: DataType.STRING, allowNull: true })
  declare initial: string;

  @Column({ type: DataType.BIGINT, allowNull: true })
  declare backup_pic: number;

  @Column({ type: DataType.BIGINT, allowNull: true })
  declare client_id: number;

  @Column({ type: DataType.BIGINT, allowNull: true })
  declare hub_id: number;

  @Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: true })
  declare active: boolean;

  @Column({ type: DataType.STRING, allowNull: true })
  declare remember_token: string;

}