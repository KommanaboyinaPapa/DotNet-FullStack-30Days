import { Component, Input } from '@angular/core';
import { Appointment } from '../models/appointment';

@Component({
  imports: [],
  selector: 'app-appointment-summary',
  styleUrl: './appointment-summary.css',
  templateUrl: './appointment-summary.html',
})
export class AppointmentSummary {
  @Input() appointments: Appointment[] = [];

  get totalAppointments(): number {
    return this.appointments.length;
  }

  get confirmedAppointments(): number {
    return this.appointments.filter(appointment => appointment.status === 'Confirmed').length;
  }

  get cancelledAppointments(): number {
    return this.appointments.filter(appointment => appointment.status === 'Cancelled').length;
  }
}
