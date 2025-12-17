import React from 'react';

export enum UserRole {
  STUDENT = 'Alumno',
  PROFESSOR = 'Profesor',
  ADMIN = 'Admin'
}

export enum AttendanceStatus {
  ACTIVE = 'En curso',
  COMPLETED = 'Completado',
  ABSENT = 'Ausente',
  LATE = 'Retraso'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl: string;
  group?: string; // For students
}

export interface ScheduleBlock {
  id: string;
  day: string; // 'Lunes', 'Martes', etc.
  startTime: string; // "09:00"
  endTime: string;   // "10:30"
  subject: string;
  professor: string;
  classroom: string;
  group: string;
  color: string; // Tailwind color class for visual distinction
}

export interface ScheduleTemplate {
  id: string;
  label: string;
  hours: number;
  startTime?: string; // "08:00"
  endTime?: string;   // "14:00"
  colorBg: string; // Tailwind bg class
  colorBorder: string; // Tailwind border class
  colorText: string; // Tailwind text class
}

export interface StatMetric {
  label: string;
  value: string;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: React.ComponentType<any>;
}

export interface TimeLog {
  id: string;
  date: string;
  checkIn: string;
  checkOut: string | null;
  total: string;
  status: AttendanceStatus;
}