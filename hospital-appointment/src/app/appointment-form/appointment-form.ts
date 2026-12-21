import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AppointmentDraft } from '../models/appointment';
import { departments, doctorsByDepartment } from '../models/static-data';

@Component({
  imports: [FormsModule],
  selector: 'app-appointment-form',
  styleUrl: './appointment-form.css',
  templateUrl: './appointment-form.html',
})
export class AppointmentForm {
  @Output() appointmentBooked = new EventEmitter<AppointmentDraft>();
  @ViewChild('appointmentForm') appointmentNgForm?: NgForm;
  @ViewChild('patientName') patientNameInput?: ElementRef<HTMLInputElement>;

  departments = departments;
  doctorsByDepartment = doctorsByDepartment;
  today = new Date().toISOString().slice(0, 10);
  termsAccepted = false;
  appointment = {
    patientName: '',
    email: '',
    phone: '',
    age: null as number | null,
    gender: '' as '' | 'Male' | 'Female' | 'Other',
    department: '',
    doctorName: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
  };

  get availableDoctors(): string[] {
    return this.doctorsByDepartment[this.appointment.department] ?? [];
  }

  departmentChanged(): void {
    this.appointment.doctorName = '';
  }

  submitAppointment(form: NgForm): void {
    if (form.invalid || !this.termsAccepted) {
      Object.values(form.controls).forEach(control => control.markAsTouched());
      return;
    }

    this.appointmentBooked.emit({
      ...this.appointment,
      age: this.appointment.age as number,
      gender: this.appointment.gender as 'Male' | 'Female' | 'Other',
    });
    this.resetAppointmentForm();
  }

  resetAppointmentForm(): void {
    this.appointment = {
      patientName: '',
      email: '',
      phone: '',
      age: null,
      gender: '',
      department: '',
      doctorName: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
    };
    this.termsAccepted = false;
    this.appointmentNgForm?.resetForm();
  }

  focusPatientName(): void {
    this.patientNameInput?.nativeElement.focus();
  }

  isPastDate(date: string): boolean {
    return !!date && date < this.today;
  }
}
