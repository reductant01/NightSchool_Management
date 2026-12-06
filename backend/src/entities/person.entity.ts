import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
  CreateDateColumn,
  UpdateDateColumn
} from 'typeorm';
import { 
  Student, 
  Teacher, 
} from '../../../libs/interface/person.interface'
import {
  StudentAttendance,
  TeacherAttendance,
  AttendanceStatus,
  ClassType
} from '../../../libs/interface/class.interface'
import {
  EventType
} from '../../../libs/interface/calendar.interface'

import { CalendarEventEntity } from './calendar.entity';



@Entity('teachers')
export class TeacherEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone_number?: string;

  @Column({ type: 'date' })
  birth_date!: Date;

  @OneToMany(() => TeacherClassScheduleEntity, schedule => schedule.teacher)
  class_schedules!: TeacherClassScheduleEntity[];

  @OneToMany(() => TeacherAttendanceEntity, attendance => attendance.teacher)
  attendances!: TeacherAttendanceEntity[];

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}

@Entity('teacher_class_schedules')
@Index(['teacher_id', 'class_type', 'day_of_week'], { unique: true })
export class TeacherClassScheduleEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  teacher_id!: number;

  @Column({
    type: 'enum',
    enum: ClassType
  })
  class_type!: ClassType;

  @Column({ type: 'int' })
  day_of_week!: number;

  @ManyToOne(() => TeacherEntity, teacher => teacher.class_schedules)
  @JoinColumn({ name: 'teacher_id' })
  teacher!: TeacherEntity;
}

@Entity('students')
export class StudentEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone_number?: string;

  @Column({ type: 'date' })
  birth_date!: Date;

  @OneToMany(() => StudentClassScheduleEntity, schedule => schedule.student)
  class_schedules!: StudentClassScheduleEntity[];

  @OneToMany(() => StudentAttendanceEntity, attendance => attendance.student)
  attendances!: StudentAttendanceEntity[];

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}

@Entity('student_class_schedules')
@Index(['student_id', 'class_type', 'day_of_week'], { unique: true })
export class StudentClassScheduleEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  student_id!: number;

  @Column({
    type: 'enum',
    enum: ClassType
  })
  class_type!: ClassType;

  @Column({ type: 'int' })
  day_of_week!: number;

  @ManyToOne(() => StudentEntity, student => student.class_schedules)
  @JoinColumn({ name: 'student_id' })
  student!: StudentEntity;
}

@Entity('teacher_attendance')
@Index(['teacher_id', 'event_id'], { unique: true })
export class TeacherAttendanceEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  teacher_id!: number;

  @Column()
  event_id!: number;

  @Column({
    type: 'enum',
    enum: AttendanceStatus,
    default: AttendanceStatus.ABSENT
  })
  status!: AttendanceStatus;

  @Column({
    type: 'enum',
    enum: EventType,
    default: EventType.CLASS
  })
  event_type!: EventType;

  @ManyToOne(() => TeacherEntity, teacher => teacher.attendances)
  @JoinColumn({ name: 'teacher_id' })
  teacher!: TeacherEntity;

  @ManyToOne(() => CalendarEventEntity)
  @JoinColumn({ name: 'event_id' })
  event!: CalendarEventEntity;
}

@Entity('student_attendance')
@Index(['student_id', 'event_id'], { unique: true })
export class StudentAttendanceEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  student_id!: number;

  @Column()
  event_id!: number;

  @Column({
    type: 'enum',
    enum: AttendanceStatus,
    default: AttendanceStatus.ABSENT
  })
  status!: AttendanceStatus;

  @Column({
    type: 'enum',
    enum: ClassType,
    nullable: true
  })
  class_type?: ClassType;

  @ManyToOne(() => StudentEntity, student => student.attendances)
  @JoinColumn({ name: 'student_id' })
  student!: StudentEntity;

  @ManyToOne(() => CalendarEventEntity)
  @JoinColumn({ name: 'event_id' })
  event!: CalendarEventEntity;
}