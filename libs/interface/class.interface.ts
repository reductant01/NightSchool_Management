import { EventType } from "./calendar.interface";

export enum AttendanceStatus {
    PRESENT = 'PRESENT',
    ABSENT = 'ABSENT',
    LATE = 'LATE',
    EXCUSED = 'EXCUSED',
    CANCELLED = 'CANCELLED',
    UNASSIGNED = 'UNASSGNED'
  }
  
export enum ClassType {
  UNKNOWN  = 'UNKNOWN',     // 개나리반   
  CLASS_1  = 'CLASS_1',     // 민들레반
  CLASS_2  = 'CLASS_2',     // 장미반
  CLASS_3  = 'CLASS_3',     // 해바라기반
  CLASS_4  = 'CLASS_4',     // 국화반
  CLASS_5  = 'CLASS_5',     // 동백반
  CLASS_6  = 'CLASS_6',     // 새싹1반
  CLASS_7  = 'CLASS_7',     // 새싹2반
  CLASS_8  = 'CLASS_8',     // 나무1반
  CLASS_9  = 'CLASS_9',     // 나무2반
  CLASS_10 = 'CLASS_10',     // 열매반
  CLASS_11 = 'CLASS_11',     // 스마트폰반
  CANCELLED  =  'CANCELLED',     // 임시
}

export interface ClassSchedule {
  class_type: ClassType;
  day_of_week: number;
}

export interface StudentAttendance {
  id: number;
  student: {
    id: number;
    name: string;
  };
  event_id: number;
  class_type?: ClassType;
  status: AttendanceStatus;
  event_date: Date;  // 이벤트의 날짜를 직접 포함
}
  
export interface TeacherAttendance {
  id: number;
  teacher: {
    id: number;
    name: string;
  };
  event_id: number;
  event_type: EventType;
  status: AttendanceStatus;
  event_date: Date;  // 이벤트의 날짜를 직접 포함
}

export interface StudentClassScheduleEntity {
  id: number;
  student_id: number;
  class_type: ClassType;
  day_of_week: number;
}

export interface TeacherClassScheduleEntity {
  id: number;
  teacher_id: number;
  class_type: ClassType;
  day_of_week: number;
}
