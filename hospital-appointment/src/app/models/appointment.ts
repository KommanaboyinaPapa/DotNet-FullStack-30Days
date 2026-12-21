export type AppointmentStatus = 'Confirmed' | 'Cancelled';

export interface Appointment {
  id: number;
  patientName: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  department: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: AppointmentStatus;
}

export type AppointmentDraft = Omit<Appointment, 'id' | 'status'>;
