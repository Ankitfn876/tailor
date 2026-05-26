import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  stats = [
    { number: '25+', label: 'Years Experience' },
    { number: '10K+', label: 'Happy Clients' },
    { number: '99%', label: 'Satisfaction Rate' },
    { number: '50+', label: 'Expert Tailors' }
  ];
}
