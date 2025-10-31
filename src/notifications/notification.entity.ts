import { Entity } from "typeorm/browser/decorator/entity/Entity.js";
import { PrimaryGeneratedColumn } from "typeorm/browser/decorator/columns/PrimaryGeneratedColumn.js";
import { Column } from "typeorm/browser/decorator/columns/Column.js";
import { CreateDateColumn } from "typeorm/browser/decorator/columns/CreateDateColumn.js"; 


@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column({ nullable: true })
  appointmentId?: string;

  @Column()
  type: 'REMINDER' | 'CONFIRMATION' | 'CANCELLATION' | 'SYSTEM';

  @Column()
  channel: 'EMAIL' | 'PUSH' | 'SMS' | 'IN_APP';

  @Column()
  message: string;

  @Column({ nullable: true })
  sentAt?: Date;

  @Column({ default: false })
  isRead: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
