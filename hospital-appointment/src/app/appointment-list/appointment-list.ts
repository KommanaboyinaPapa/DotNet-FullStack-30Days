import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Appointment } from '../models/appointment';
import { departments } from '../models/static-data';
import { AppointmentCard } from '../appointment-card/appointment-card';

@Component({
  imports: [FormsModule, AppointmentCard],
  selector: 'app-appointment-list',
  styleUrl: './appointment-list.css',
  templateUrl: './appointment-list.html',
})
export class AppointmentList {
  @Input() appointments: Appointment[] = [];
  @Output() appointmentCancelled = new EventEmitter<number>();

  searchText = '';
  selectedDepartment = '';
  departments = departments;

  get filteredAppointments(): Appointment[] {
    const search = this.searchText.trim().toLowerCase();
    return this.appointments.filter(appointment =>
      (!search || appointment.patientName.toLowerCase().includes(search)) &&
      (!this.selectedDepartment || appointment.department === this.selectedDepartment),
    );
  }

  forwardCancellation(id: number): void {
    this.appointmentCancelled.emit(id);
  }
}
