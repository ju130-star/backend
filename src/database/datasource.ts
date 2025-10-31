import { DataSource } from 'typeorm';
import { UserEntity } from '../users/user.entity';
import { ServicesItem } from '../services/service.entity';
import { AppointmentEntity } from '../appointments/appointment.entity';
import { AppointmentHistoryEntity } from '../appointments/appointment-history.entity';
import { WorkingHoursEntity } from '../working-hours/working-hours.entity';
import { NotificationEntity } from '../notifications/notification.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'sua_senha',
  database: 'agendamento',
  entities: [
    UserEntity,
    ServicesItem,
    AppointmentEntity,
    AppointmentHistoryEntity,
    WorkingHoursEntity,
    NotificationEntity,
  ],
  synchronize: true, // só em dev
});
