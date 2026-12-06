import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column,
  OneToOne,
  OneToMany,
  ManyToOne,
  JoinColumn,
  Check,
  CreateDateColumn,
  UpdateDateColumn
} from 'typeorm';
import { 
  CalendarDay,
  CalendarEvent,
  EventType
} from '../../../libs/interface/calendar.interface';
import { ClassType } from '../../../libs/interface/class.interface';
import { StudentEntity, TeacherEntity, StudentAttendanceEntity, TeacherAttendanceEntity } from './person.entity';
import { CalendarEventDescriptionEntity } from './calendar-description.entity';

@Entity('calendar_event')
// @Check(`
//   (event_type = 'CLASS' AND class_type IS NOT NULL) OR 
//   (event_type != 'CLASS' AND class_type IS NULL)
// `)
export class CalendarEventEntity implements CalendarEvent {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'date' })
  event_date!: CalendarDay;

  @Column({
    type: 'enum',
    enum: EventType
  })
  event_type!: EventType;

  @Column({ 
    type: 'enum',
    enum: ClassType,
    nullable: true
  })
  class_type?: ClassType;

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;

  @Column({ type: 'boolean', default: false })
  is_recurring?: boolean;

  @Column({ type: 'varchar', length: 100, nullable: true })
  recurrence_pattern?: string;

  @OneToOne(() => CalendarEventDescriptionEntity, description => description.event, {
    cascade: true
  })
  @JoinColumn()
  description!: CalendarEventDescriptionEntity;

  @OneToMany(() => TeacherAttendanceEntity, attendance => attendance.event)
  teacher_attendances!: TeacherAttendanceEntity[];

  // 수업 이벤트인 경우에만 사용
  @OneToMany(() => StudentAttendanceEntity, attendance => attendance.event)
  student_attendances?: StudentAttendanceEntity[];

  @OneToMany(() => CalendarEventTeacherEntity, teacherEvent => teacherEvent.event, {
    cascade: true
  })
  teachers!: CalendarEventTeacherEntity[];

  @OneToMany(() => CalendarEventStudentEntity, studentEvent => studentEvent.event, {
    cascade: true,
    nullable: true
  })
  students?: CalendarEventStudentEntity[];

}

export type ClassEvent = CalendarEventEntity & {
  event_type: EventType.CLASS;
  class_type: ClassType;
  students: CalendarEventStudentEntity[];
  student_attendances: StudentAttendanceEntity[];
};

export type NonClassEvent = CalendarEventEntity & {
  event_type: Exclude<EventType, EventType.CLASS>;
  class_type: undefined;
  students: undefined;
  student_attendances: undefined;
};



@Entity('calendar_event_teacher')
export class CalendarEventTeacherEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  event_id!: number;

  @Column()
  teacher_id!: number;

  @ManyToOne(() => CalendarEventEntity, event => event.teachers)
  @JoinColumn({ name: 'event_id' })
  event!: CalendarEventEntity;

  @ManyToOne(() => TeacherEntity)
  @JoinColumn({ name: 'teacher_id' })
  teacher!: TeacherEntity;
}

@Entity('calendar_event_student')
// @Check(`EXISTS (
//   SELECT 1 FROM calendar_event 
//   WHERE id = event_id AND event_type = 'CLASS'
// )`)
export class CalendarEventStudentEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  event_id!: number;

  @Column()
  student_id!: number;

  @ManyToOne(() => CalendarEventEntity, event => event.students)
  @JoinColumn({ name: 'event_id' })
  event!: CalendarEventEntity;

  @ManyToOne(() => StudentEntity)
  @JoinColumn({ name: 'student_id' })
  student!: StudentEntity;
}

@Entity('calendar_event_cancellation')
// @Check(`EXISTS (
//     SELECT 1 FROM calendar_event 
//     WHERE id = event_id AND event_type = 'CLASS'
//   )`)
export class ClassCancellationEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => CalendarEventEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'event_id' })
  event!: CalendarEventEntity;

  @Column()
  teacher_id!: number;

  @Column({ type: 'text', nullable: true })
  cancellation_reason?: string;

  @CreateDateColumn({ type: 'timestamp' })
  cancelled_at!: Date;
}