
import { Component } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-reactive-login-form',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './reactive-login-form.html',
  styleUrl: './reactive-login-form.css',
})
export class ReactiveLoginForm {

  loginForm: FormGroup;
  profileForm: FormGroup;

  constructor() {

    // Login Form
    this.loginForm = new FormGroup({
      username: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    });

    // Profile Form
    this.profileForm = new FormGroup({

      name: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(10)
      ]),

      email: new FormControl('', [
        Validators.required,
        Validators.email
      ]),

      age: new FormControl('', [
        Validators.min(18)
      ]),

      skills: new FormArray([
        new FormControl('', [
          Validators.required,
          Validators.minLength(2)
        ])
      ])

    });
  }

  // Get skills
  getSkills() {
    return (this.profileForm.get('skills') as FormArray).controls;
  }

  // Add skill
  addSkill() {
    const skills = this.profileForm.get('skills') as FormArray;

    skills.push(
      new FormControl('', [
        Validators.required,
        Validators.minLength(2)
      ])
    );
  }

  // Remove skill
  removeSkill(index: number) {
    const skills = this.profileForm.get('skills') as FormArray;

    skills.removeAt(index);
  }
  handleProfileSubmit(){
    console.log(this.profileForm.value);
  }
  // Handle Login
  handleLogin() {
    if (this.loginForm.valid) {
      console.log(this.loginForm.value);
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  // Handle Profile Submit
  handleSubmit() {
    if (this.profileForm.valid) {
      console.log(this.profileForm.value);
    } else {
      this.profileForm.markAllAsTouched();
    }
  }
}
