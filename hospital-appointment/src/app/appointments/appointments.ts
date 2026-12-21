import { Component, ViewChild } from '@angular/core';
import { Appointment, AppointmentDraft } from '../models/appointment';
import { AppointmentForm } from '../appointment-form/appointment-form';
import { AppointmentList } from '../appointment-list/appointment-list';
import { AppointmentSummary } from '../appointment-summary/appointment-summary';

@Component({
  imports: [AppointmentForm, AppointmentList, AppointmentSummary],
  selector: 'app-appointments',
  styleUrl: './appointments.css',
  templateUrl: './appointments.html',
})
export class Appointments {
  @ViewChild(AppointmentForm) appointmentForm?: AppointmentForm;
  appointments: Appointment[] = [];

  bookAppointment(draft: AppointmentDraft): void {
    const nextId = this.appointments.length
      ? Math.max(...this.appointments.map(appointment => appointment.id)) + 1
      : 1;
    this.appointments = [...this.appointments, { ...draft, id: nextId, status: 'Confirmed' }];
  }

  cancelAppointment(id: number): void {
    this.appointments = this.appointments.map(appointment =>
      appointment.id === id && appointment.status !== 'Cancelled'
        ? { ...appointment, status: 'Cancelled' }
        : appointment,
    );
  }

  clearForm(): void {
    this.appointmentForm?.resetAppointmentForm();
  }

  focusPatientName(): void {
    this.appointmentForm?.focusPatientName();
  }
}
