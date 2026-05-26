import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface BookingForm {
  name: string;
  mobile: string;
  service: string;
  date: string;
  message: string;
}

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.scss'
})
export class BookingComponent {
  isSubmitted = signal(false);
  isSubmitting = signal(false);

  formData: BookingForm = {
    name: '',
    mobile: '',
    service: '',
    date: '',
    message: ''
  };

  services = [
    'Suit Stitching',
    'Blouse Design',
    'Pant Alteration',
    'Sherwani',
    'Wedding Dress',
    'Kids Wear',
    'Custom Fitting',
    'Home Measurement'
  ];

  get todayDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  onSubmit(): void {
    if (!this.formData.name || !this.formData.mobile || !this.formData.service || !this.formData.date) {
      return;
    }

    this.isSubmitting.set(true);

    // Simulate API call
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.isSubmitted.set(true);
      this.resetForm();

      setTimeout(() => {
        this.isSubmitted.set(false);
      }, 5000);
    }, 1500);
  }

  private resetForm(): void {
    this.formData = {
      name: '',
      mobile: '',
      service: '',
      date: '',
      message: ''
    };
  }
}
