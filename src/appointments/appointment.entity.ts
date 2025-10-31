import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { UserEntity } from '../users/user.entity';
import { ServiceEntity } from '../services/service.entity';

@Entity('appointments')
export class AppointmentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'clientId' })
  client: UserEntity;

  @Column('uuid')
  clientId: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'ownerId' })
  owner: UserEntity;

  @Column('uuid')
  ownerId: string;

  @ManyToOne(() => ServiceEntity)
  @JoinColumn({ name: 'serviceId' })
  service: ServiceEntity;

  @Column('uuid')
  serviceId: string;

  @Column('timestamptz')
  scheduledAt: Date;

  @Column('timestamptz', { nullable: true })
  endAt?: Date;

  @Column({ default: 'SCHEDULED' })
  status: string;

  @Column('int')
  priceCents: number;

  @Column({ nullable: true })
  notes?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column('timestamptz', { nullable: true })
  cancelledAt?: Date;

  @Column({ nullable: true })
  cancellationReason?: string;
}
