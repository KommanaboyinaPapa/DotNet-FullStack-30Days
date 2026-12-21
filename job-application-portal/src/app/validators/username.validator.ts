import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function usernameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    return /^[A-Za-z][A-Za-z0-9_]*$/.test(control.value) ? null : { usernameFormat: true };
  };
}
