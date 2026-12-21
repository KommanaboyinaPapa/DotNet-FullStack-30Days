import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Appointment } from '../models/appointment';

@Component({
  imports: [NgClass],
  selector: 'app-appointment-card',
  styleUrl: './appointment-card.css',
  templateUrl: './appointment-card.html',
})
export class AppointmentCard {
  @Input({ required: true }) appointment!: Appointment;
  @Output() appointmentCancelled = new EventEmitter<number>();

  cancel(): void {
    if (this.appointment.status !== 'Cancelled') {
      this.appointmentCancelled.emit(this.appointment.id);
    }
  }
}
