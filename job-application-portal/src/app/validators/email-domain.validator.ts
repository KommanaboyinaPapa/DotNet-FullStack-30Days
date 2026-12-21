import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function emailDomainValidator(allowedDomains: string[] = ['gmail.com', 'outlook.com', 'yahoo.com']): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value || typeof control.value !== 'string') return null;
    const at = control.value.lastIndexOf('@');
    if (at < 0) return null;
    const domain = control.value.substring(at + 1).toLowerCase();
    return allowedDomains.includes(domain) ? null : { emailDomain: { allowedDomains } };
  };
}
