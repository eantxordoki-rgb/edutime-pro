import { ScheduleBlock, TimeLog, AttendanceStatus, User, UserRole, ScheduleTemplate } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex Morgan',
  role: UserRole.STUDENT,
  group: 'Ingeniería 2A',
  avatarUrl: 'https://picsum.photos/100/100'
};

export const PROFESSORS = [
  { id: 'p1', name: 'Dr. Smith', department: 'Matemáticas' },
  { id: 'p2', name: 'Dra. Garcia', department: 'Física' },
  { id: 'p3', name: 'Prof. Ruiz', department: 'Informática' },
  { id: 'p4', name: 'Mikel Oyarzabal', department: 'Euskera' },
  { id: 'p5', name: 'Ana Ibarra', department: 'Inglés' },
];

export const WEEK_DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
export const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
];

export const SCHEDULE_TEMPLATES: ScheduleTemplate[] = [
  { 
    id: 'morning', 
    label: 'Ikaslerik gabe', 
    hours: 6, 
    startTime: '08:00',
    endTime: '14:00',
    colorBg: 'bg-yellow-500', 
    colorBorder: 'border-yellow-600',
    colorText: 'text-yellow-950'
  },
  { 
    id: 'afternoon', 
    label: 'Udako ordutegia', 
    hours: 5, 
    startTime: '08:00',
    endTime: '13:00',
    colorBg: 'bg-blue-600', 
    colorBorder: 'border-blue-700',
    colorText: 'text-white'
  },
  { 
    id: 'half', 
    label: 'Lan arratsaldea', 
    hours: 2, 
    startTime: '15:00',
    endTime: '17:00',
    colorBg: 'bg-emerald-500', 
    colorBorder: 'border-emerald-600',
    colorText: 'text-white'
  },
  { 
    id: 'monday_afternoon', 
    label: 'Astelehen arratsaldea', 
    hours: 2, 
    startTime: '15:00',
    endTime: '17:00',
    colorBg: 'bg-indigo-600', 
    colorBorder: 'border-indigo-700',
    colorText: 'text-white'
  },
  { 
    id: 'holiday', 
    label: 'Fiesta', 
    hours: 0, 
    startTime: '',
    endTime: '',
    colorBg: 'bg-red-600', 
    colorBorder: 'border-red-700',
    colorText: 'text-white'
  },
  { 
    id: 'clear', 
    label: 'Vacío / Borrar', 
    hours: 0, 
    colorBg: 'bg-slate-700', 
    colorBorder: 'border-slate-600',
    colorText: 'text-slate-300'
  }
];

export const MOCK_SCHEDULE: ScheduleBlock[] = [
  { id: '1', day: 'Lunes', startTime: '09:00', endTime: '11:00', subject: 'Matemáticas Avanzadas', professor: 'Dr. Smith', classroom: 'A-101', group: 'Ing-2A', color: 'bg-blue-600' },
  { id: '2', day: 'Lunes', startTime: '11:30', endTime: '13:30', subject: 'Física II', professor: 'Dra. Garcia', classroom: 'Lab-3', group: 'Ing-2A', color: 'bg-purple-600' },
  { id: '3', day: 'Martes', startTime: '09:00', endTime: '11:00', subject: 'Programación Web', professor: 'Prof. Ruiz', classroom: 'C-204', group: 'Ing-2A', color: 'bg-emerald-600' },
  { id: '4', day: 'Miércoles', startTime: '10:00', endTime: '12:00', subject: 'Bases de Datos', professor: 'Prof. Chen', classroom: 'C-205', group: 'Ing-2A', color: 'bg-amber-600' },
  { id: '5', day: 'Jueves', startTime: '09:00', endTime: '11:00', subject: 'Matemáticas Avanzadas', professor: 'Dr. Smith', classroom: 'A-101', group: 'Ing-2A', color: 'bg-blue-600' },
  { id: '6', day: 'Viernes', startTime: '09:00', endTime: '13:00', subject: 'Proyecto Final', professor: 'Varios', classroom: 'Taller', group: 'Ing-2A', color: 'bg-rose-600' },
  // Overlapping/Other groups for filtering demo
  { id: '7', day: 'Martes', startTime: '09:00', endTime: '11:00', subject: 'Introducción al Diseño', professor: 'Prof. Art', classroom: 'A-102', group: 'Diseño-1B', color: 'bg-pink-600' },
];

export const RECENT_LOGS: TimeLog[] = [
  { id: 'l1', date: 'Hoy, 24 Oct', checkIn: '08:55 AM', checkOut: null, total: 'En curso', status: AttendanceStatus.ACTIVE },
  { id: 'l2', date: 'Ayer, 23 Oct', checkIn: '08:50 AM', checkOut: '04:05 PM', total: '7h 15m', status: AttendanceStatus.COMPLETED },
  { id: 'l3', date: '22 Oct', checkIn: '09:05 AM', checkOut: '04:00 PM', total: '6h 55m', status: AttendanceStatus.LATE },
  { id: 'l4', date: '21 Oct', checkIn: '09:00 AM', checkOut: '05:00 PM', total: '8h 00m', status: AttendanceStatus.COMPLETED },
];

export const CHART_DATA = [
  { name: 'Lun', hours: 7.2, expected: 8 },
  { name: 'Mar', hours: 8.5, expected: 8 },
  { name: 'Mié', hours: 6.8, expected: 8 },
  { name: 'Jue', hours: 9.0, expected: 8 },
  { name: 'Vie', hours: 5.5, expected: 6 }, // Half day mock
  { name: 'Sáb', hours: 0, expected: 0 },
  { name: 'Dom', hours: 0, expected: 0 },
];