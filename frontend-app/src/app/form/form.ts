import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css'
})
export class Form {

  firstName: string = '';
  email: string = '';

  @Output() userData = new EventEmitter<any>();

  submitForm() {
    const user = {
      firstName: this.firstName,
      email: this.email
    };

    this.userData.emit(user);

    this.firstName = '';
    this.email = '';
  }
}
