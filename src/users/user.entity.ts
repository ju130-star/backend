import { Column } from 'typeorm/browser/decorator/columns/Column.js';
import { CreateDateColumn } from 'typeorm/browser/decorator/columns/CreateDateColumn.js';
import { PrimaryGeneratedColumn } from 'typeorm/browser/decorator/columns/PrimaryGeneratedColumn.js';
import { UpdateDateColumn } from 'typeorm/browser/decorator/columns/UpdateDateColumn.js';
import { Entity } from 'typeorm/browser/decorator/entity/Entity.js';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ default: 'CLIENT' })
  role: 'OWNER' | 'CLIENT' | 'STAFF';

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  passwordHash?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
