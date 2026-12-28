import { AbstractControl,EmailValidator,ValidationErrors } from "@angular/forms";
export function passwordValidator(control:AbstractControl){
  const password = control.value;
  if(!password){
    return null;
  }
  const hasUpperCase=/[A-Z]/.test(password);
  const hasLowerCase=/[a-z]/.test(password);
  const hasNumber=/[0-9]/.test(password);
  const hasSpecialChar=/[^A-ZA-Z0-9\s]/.test(password)
  const hasMinLength=password.length>=6&&password<=8;
  if(hasUpperCase&&hasLowerCase&&hasNumber&&hasMinLength){
    return null
  }
  return {invalidPassword:true};
}
  export function emailValidator(control: AbstractControl) {

  const email =control.value;
  if(!email){
    return null;
  }
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (emailPattern.test(email)) {
    return null;
  }

  return { invalidEmail: true };
}

