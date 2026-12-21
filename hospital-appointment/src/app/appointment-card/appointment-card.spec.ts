import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppointmentCard } from './appointment-card';

describe('AppointmentCard', () => {
  let component: AppointmentCard;
  let fixture: ComponentFixture<AppointmentCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppointmentCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AppointmentCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('appointment', {
      id: 1,
      patientName: 'Test Patient',
      email: 'test@example.com',
      phone: '1234567890',
      age: 30,
      gender: 'Other',
      department: 'General Medicine',
      doctorName: 'Dr. Maya Patel',
      appointmentDate: '2026-12-22',
      appointmentTime: '10:00',
      reason: 'Routine consultation',
      status: 'Confirmed',
    });
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
