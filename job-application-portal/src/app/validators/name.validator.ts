import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function nameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    return /^[A-Za-z]+(?: [A-Za-z]+)*$/.test(control.value) ? null : { nameFormat: true };
  };
}
