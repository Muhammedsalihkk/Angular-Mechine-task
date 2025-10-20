import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface RegistrationData {
  firstName: string;
  lastName: string;
  age: number;
  workEmail: string;
  gender: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
}

@Component({
  selector: 'app-form',
  standalone: true, // ✅ Add this
  imports: [CommonModule, FormsModule], // ✅ Works now
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css'] // ✅ should be plural (styleUrls)
})
export class FormComponent implements OnInit {

  isSubmitted = false;
  showDebugInfo = true; // Set false in production

  formData: RegistrationData = {
    firstName: '',
    lastName: '',
    age: 0,
    workEmail: '',
    gender: 'male',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  };

  constructor() {}

  ngOnInit(): void {}

  passwordsMatch(): boolean {
    return this.formData.password === this.formData.confirmPassword;
  }

  onSubmit(form: any): void {
    this.isSubmitted = true;

    if (form.valid && this.passwordsMatch()) {
      console.log('Form submitted successfully!', this.formData);
    } else {
      console.log('Form is invalid');
    }
  }
}
