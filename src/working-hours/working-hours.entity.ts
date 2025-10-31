import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('working_hours')
export class WorkingHours {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  ownerId: string;

  @Column()
  weekday: number; // 0 = domingo, 6 = sábado

  @Column()
  startTime: string;

  @Column()
  endTime: string;

  @Column({ default: true })
  isWorking: boolean;

  @Column({ nullable: true })
  notes?: string;
}
