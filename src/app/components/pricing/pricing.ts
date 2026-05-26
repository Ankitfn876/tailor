import { Component } from '@angular/core';

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
  cta: string;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  templateUrl: './pricing.html',
  styleUrl: './pricing.scss'
})
export class PricingComponent {
  plans: PricingPlan[] = [
    {
      name: 'Basic',
      price: 'Rs. 1,999',
      period: 'starting from',
      description: 'Essential tailoring services for everyday wear',
      features: [
        'Pant stitching and alteration',
        'Shirt stitching',
        'Basic blouse design',
        'Standard fabric options',
        'In-shop measurements',
        '7-day delivery'
      ],
      popular: false,
      cta: 'Get Started'
    },
    {
      name: 'Premium',
      price: 'Rs. 5,999',
      period: 'starting from',
      description: 'Premium bespoke tailoring with luxury finishing',
      features: [
        'Everything in Basic',
        'Full suit stitching',
        'Designer blouse and saree work',
        'Premium fabric selection',
        'Home measurement service',
        'Express 4-day delivery',
        'Two free alterations',
        'Personal style consultation'
      ],
      popular: true,
      cta: 'Most Popular'
    },
    {
      name: 'Royal',
      price: 'Rs. 14,999',
      period: 'starting from',
      description: 'Luxury bespoke tailoring for special occasions',
      features: [
        'Everything in Premium',
        'Sherwani and wedding outfits',
        'Bridal and groom collection',
        'Imported and designer fabrics',
        'VIP home service',
        'Priority 2-day delivery',
        'Unlimited alterations',
        'Lifetime fitting guarantee',
        'Complimentary accessories'
      ],
      popular: false,
      cta: 'Go Royal'
    }
  ];

  scrollToBooking(): void {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
