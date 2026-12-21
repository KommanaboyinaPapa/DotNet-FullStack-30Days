import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function minimumAgeValidator(minimumAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const birth = new Date(control.value);
    if (Number.isNaN(birth.getTime())) return { invalidDate: true };
    const today = new Date();
    if (birth > today) return { futureDate: true };
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--;
    return age >= minimumAge ? null : { minimumAge: { requiredAge: minimumAge, actualAge: age } };
  };
}
