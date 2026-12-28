
import { Component } from '@angular/core';

import {
  FormGroup,
  FormControl,
  FormArray,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

@Component({
  selector: 'app-profile-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './profile-form.html',
  styleUrl: './profile-form.css'
})
export class ProfileForm {

  profileForm: FormGroup;

  constructor() {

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
        Validators.required,
        Validators.min(1),
        Validators.max(100)
      ]),

      skills: new FormArray([
        new FormControl('', Validators.required)
      ])

    });

  }

  // Get Skills
  getSkill(): FormArray {
    return this.profileForm.get('skills') as FormArray;
  }

  // Add Skill
  addSkill() {
    this.getSkill().push(
      new FormControl('', Validators.required)
    );
  }

  // Remove Skill
  removeSkill(index: number) {
    this.getSkill().removeAt(index);
  }

  // Handle Submit
  handleSubmit() {

    if (this.profileForm.valid) {

      console.log('Profile Submitted Successfully!');
      console.log(this.profileForm.value);

    } else {

      console.log('Please enter all required details');
      this.profileForm.markAllAsTouched();

    }

  }

}
