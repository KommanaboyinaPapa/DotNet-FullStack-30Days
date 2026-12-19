import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Form } from '../form/form';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [Form, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  receivedUser: any = null;

  receiveData(data: any) {
    this.receivedUser = data;
    console.log('Received from Child:', data);
  }
}
