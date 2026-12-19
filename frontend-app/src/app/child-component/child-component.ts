import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child-component',
  standalone: true,
  templateUrl: './child-component.html',
  styleUrl: './child-component.css'
})
export class ChildComponent {

  @Input() student: any = {};

  @Output() booking = new EventEmitter<string>();

  bookTicket() {
    this.booking.emit('Ticket booked successfully');
  }
}
