import { Component } from '@angular/core';

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  templateUrl: './why-choose-us.html',
  styleUrl: './why-choose-us.scss'
})
export class WhyChooseUsComponent {
  features = [
    {
      icon: 'FIT',
      title: 'Perfect Fitting',
      description: 'Precision body measurements and expert fitting ensure every garment feels made only for you.'
    },
    {
      icon: 'EXP',
      title: 'Experienced Tailors',
      description: '25+ years of mastery in bespoke tailoring with a team of skilled craftsmen.'
    },
    {
      icon: 'FIN',
      title: 'Premium Finishing',
      description: 'Hand-finished details, reinforced seams, and luxurious touches on every garment.'
    },
    {
      icon: 'FAST',
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising quality. Express service is available.'
    },
    {
      icon: 'SAVE',
      title: 'Affordable Pricing',
      description: 'Premium quality at competitive prices with transparent estimates and no hidden charges.'
    },
    {
      icon: 'HOME',
      title: 'Home Measurement',
      description: 'Convenient at-home measurement service, so our tailor can come to you.'
    }
  ];
}
