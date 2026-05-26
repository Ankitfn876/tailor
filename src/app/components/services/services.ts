import { Component } from '@angular/core';

interface Service {
  icon: string;
  title: string;
  description: string;
  price: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class ServicesComponent {
  services: Service[] = [
    {
      icon: 'SU',
      title: 'Suit Stitching',
      description: 'Bespoke suits crafted to perfection with premium fabrics and impeccable fitting for every occasion.',
      price: 'From Rs. 4,999'
    },
    {
      icon: 'BL',
      title: 'Blouse Design',
      description: 'Elegant blouse designs with intricate embroidery, modern cuts, and perfect fitting for every saree.',
      price: 'From Rs. 1,499'
    },
    {
      icon: 'PA',
      title: 'Pant Alteration',
      description: 'Expert alteration services: hemming, tapering, waist adjustment, and complete restyling.',
      price: 'From Rs. 499'
    },
    {
      icon: 'SH',
      title: 'Sherwani',
      description: 'Royal sherwanis with exquisite embroidery and luxurious fabric for weddings and special events.',
      price: 'From Rs. 8,999'
    },
    {
      icon: 'WD',
      title: 'Wedding Dress',
      description: 'Stunning bridal and groom outfits designed to make your special day truly unforgettable.',
      price: 'From Rs. 12,999'
    },
    {
      icon: 'KW',
      title: 'Kids Wear',
      description: 'Adorable custom outfits for children: comfortable, stylish, and perfectly sized for little ones.',
      price: 'From Rs. 999'
    },
    {
      icon: 'CF',
      title: 'Custom Fitting',
      description: 'Precision body measurements and custom fitting service at our shop or at your home.',
      price: 'From Rs. 299'
    }
  ];
}
