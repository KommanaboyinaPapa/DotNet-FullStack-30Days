import { Component, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApplicationService } from '../services/application';
import { nameValidator } from '../validators/name.validator';
import { emailDomainValidator } from '../validators/email-domain.validator';
import { passwordStrengthValidator } from '../validators/password-strength.validator';
import { passwordMatchValidator } from '../validators/password-match.validator';
import { minimumAgeValidator } from '../validators/minimum-age.validator';
import { usernameValidator } from '../validators/username.validator';
import { JsonPipe } from '@angular/common';
import {
  AccountInformation, EducationalInformation, JobApplication, PersonalInformation,
  ProfessionalInformation, Project, Skill
} from '../models/application';

function duplicateSkillsValidator(control: AbstractControl): ValidationErrors | null {
  const names = (control as FormArray).controls
    .map(skill => String(skill.get('skillName')?.value).trim().toLowerCase())
    .filter(name => !!name);
  return new Set(names).size === names.length ? null : { duplicateSkills: true };
}

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-job-application-form',
  styleUrl: './job-application-form.css',
  templateUrl: './job-application-form.html',
})
export class JobApplicationForm {
  private fb = inject(FormBuilder);
  private applicationService = inject(ApplicationService);
  private router = inject(Router);

  qualifications = ['B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'];
  roles = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Software Tester', 'Data Analyst', 'UI/UX Designer'];
  proficiencyLevels = ['Beginner', 'Intermediate', 'Advanced'];
  submitted = false;
  today = new Date().toISOString().slice(0, 10);

  applicationForm = this.fb.group({
    personalInformation: this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3), nameValidator()]],
      email: ['', [Validators.required, Validators.email, emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com'])]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      dateOfBirth: ['', [Validators.required, minimumAgeValidator(18)]],
      gender: ['', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]],
      city: ['', Validators.required],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
    }),
    educationalInformation: this.fb.group({
      qualification: ['', Validators.required],
      specialization: ['', Validators.required],
      collegeName: ['', Validators.required],
      graduationYear: [null as number | null, [Validators.required, Validators.max(new Date().getFullYear())]],
      percentage: [null as number | null, [Validators.required, Validators.min(0), Validators.max(100)]]
    }),
    professionalInformation: this.fb.group({
      jobRole: ['', Validators.required],
      experienceType: ['Fresher', Validators.required],
      yearsOfExperience: [null as number | null],
      previousCompany: [''],
      expectedSalary: [null as number | null, [Validators.required, Validators.min(15000)]],
      preferredLocation: ['', Validators.required],
      noticePeriod: ['']
    }),
    accountInformation: this.fb.group({
      username: ['', [Validators.required, Validators.minLength(5), usernameValidator()]],
      password: ['', [Validators.required, Validators.minLength(6), passwordStrengthValidator()]],
      confirmPassword: ['', Validators.required],
      termsAccepted: [false, Validators.requiredTrue]
    }, { validators: passwordMatchValidator }),
    skills: this.fb.array([this.createSkill()], [Validators.required, duplicateSkillsValidator]),
    projects: this.fb.array<FormGroup>([])
  });

  constructor() {
    this.applicationForm.controls.professionalInformation.controls.experienceType.valueChanges.subscribe(type => {
      this.configureExperience(type);
    });
  }

  get personal() { return this.applicationForm.controls.personalInformation; }
  get education() { return this.applicationForm.controls.educationalInformation; }
  get professional() { return this.applicationForm.controls.professionalInformation; }
  get account() { return this.applicationForm.controls.accountInformation; }
  get skills() { return this.applicationForm.controls.skills; }
  get projects() { return this.applicationForm.controls.projects; }

  isInvalid(control: AbstractControl): boolean {
    return control.invalid && (control.touched || control.dirty);
  }

  hasError(control: AbstractControl, error: string): boolean {
    return !!control.errors?.[error];
  }

  createSkill(): FormGroup {
    return this.fb.group({
      skillName: ['', Validators.required],
      proficiencyLevel: ['Beginner', Validators.required]
    });
  }

  createProject(): FormGroup {
    return this.fb.group({
      projectTitle: ['', Validators.required],
      technologiesUsed: ['', Validators.required],
      projectDescription: ['', [Validators.required, Validators.minLength(20)]],
      githubUrl: ['', Validators.pattern(/^(https?:\/\/)?(www\.)?github\.com\/.+$/i)]
    });
  }

  addSkill(): void {
    if (this.skills.length >= 10) return;
    const names = this.skills.controls.map(control => String(control.get('skillName')?.value).trim().toLowerCase());
    const last = this.skills.at(this.skills.length - 1);
    if (names[this.skills.length - 1] && names.filter(name => name === names[names.length - 1]).length > 1) return;
    if (last.get('skillName')?.invalid) {
      last.markAllAsTouched();
      return;
    }
    this.skills.push(this.createSkill());
  }

  removeSkill(index: number): void {
    if (this.skills.length > 1) this.skills.removeAt(index);
  }

  skillIsDuplicate(index: number): boolean {
    const name = String(this.skills.at(index).get('skillName')?.value).trim().toLowerCase();
    return !!name && this.skills.controls.filter(control => String(control.get('skillName')?.value).trim().toLowerCase() === name).length > 1;
  }

  addProject(): void {
    this.projects.push(this.createProject());
  }

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  configureExperience(type: string | null): void {
    const experienced = type === 'Experienced';
    const years = this.professional.controls.yearsOfExperience;
    const company = this.professional.controls.previousCompany;
    const notice = this.professional.controls.noticePeriod;
    if (experienced) {
      years.setValidators([Validators.required, Validators.min(0.1)]);
      company.setValidators(Validators.required);
      notice.setValidators(Validators.required);
    } else {
      years.clearValidators();
      company.clearValidators();
      notice.clearValidators();
      years.setValue(null);
      company.setValue('');
      notice.setValue('');
    }
    [years, company, notice].forEach(control => control.updateValueAndValidity());
  }

  fillDemoWithSetValue(): void {
    this.applicationForm.setValue({
      personalInformation: { fullName: 'Demo Applicant', email: 'demo@gmail.com', phone: '9876543210', dateOfBirth: '1995-01-01', gender: 'Female', address: '123 Main Street, Near Park', city: 'Hyderabad', pinCode: '500001' },
      educationalInformation: { qualification: 'B.Tech', specialization: 'Computer Science', collegeName: 'Demo College', graduationYear: 2017, percentage: 78 },
      professionalInformation: { jobRole: 'Frontend Developer', experienceType: 'Fresher', yearsOfExperience: null, previousCompany: '', expectedSalary: 18000, preferredLocation: 'Hyderabad', noticePeriod: '' },
      accountInformation: { username: 'Demo_User', password: 'Demo@123', confirmPassword: 'Demo@123', termsAccepted: true },
      skills: [{ skillName: 'Angular', proficiencyLevel: 'Advanced' }],
      projects: [{ projectTitle: 'Portfolio Portal', technologiesUsed: 'Angular, TypeScript', projectDescription: 'A responsive portfolio application built with Angular.', githubUrl: 'https://github.com/demo/portfolio' }]
    });
  }

  patchPersonalInformation(): void {
    this.personal.patchValue({ city: 'Hyderabad', pinCode: '500001' });
  }

  resetForm(): void {
    this.submitted = false;
    this.applicationForm.reset();
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      return;
    }
    const raw = this.applicationForm.getRawValue();
    const { password: _password, confirmPassword: _confirmPassword, ...account } = raw.accountInformation;
    const application: Omit<JobApplication, 'id'> = {
      personalInformation: raw.personalInformation as unknown as PersonalInformation,
      educationalInformation: raw.educationalInformation as unknown as EducationalInformation,
      professionalInformation: raw.professionalInformation as unknown as ProfessionalInformation,
      accountInformation: { username: account.username ?? '', termsAccepted: account.termsAccepted ?? false } as AccountInformation,
      skills: raw.skills as unknown as Skill[],
      projects: raw.projects as unknown as Project[]
    };
    this.applicationService.addApplication(application);
    void this.router.navigate(['/applications']);
  }
}
