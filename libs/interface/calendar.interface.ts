import { ClassType, AttendanceStatus } from "./class.interface";

export enum EventType {
    HOLIDAY = 'HOLIDAY',
    CLASS = 'CLASS',
    MEETING = 'MEETING',
    ACTIVITY = 'ACTIVITY'
  }

export type CalendarDay = Date;

export interface CalendarEvent {
    id: number;
    event_type: EventType;
    class_type?: ClassType;
    event_date: Date;
    is_recurring?: boolean;
    recurrence_pattern?: string;
  }

export interface CalendarEventDetail extends CalendarEvent{
    description : string;
}

