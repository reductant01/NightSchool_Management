import { 
    Entity, 
    PrimaryGeneratedColumn, 
    Column,
    OneToOne,
  } from 'typeorm';

import {
    CalendarEventEntity
}from './calendar.entity'

@Entity('calendar_event_description')
export class CalendarEventDescriptionEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'text' })
  description!: string;

  @OneToOne(() => CalendarEventEntity, event => event.description)
  event!: CalendarEventEntity;
}