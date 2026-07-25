import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class UserEntity {
  @PrimaryGeneratedColumn({
    type: 'int',
    unsigned: true,
  })
  id: number;

  @Column({
    length: 100,
  })
  fullName: string;

  @Column({
    type: 'int',
    unsigned: true,
  })
  age: number;

  @Column({
    default: 'active',
  })
  status: string;
}
