import { Component, signal, OnInit, OnDestroy } from '@angular/core';

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  review: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class TestimonialsComponent implements OnInit, OnDestroy {
  currentIndex = signal(0);
  private intervalId: any;

  testimonials: Testimonial[] = [
    {
      name: 'Rajesh Kumar',
      role: 'Business Executive',
      avatar: 'RK',
      rating: 5,
      review: 'Absolutely fantastic tailoring! My wedding sherwani was crafted to perfection. The attention to detail and the quality of fabric used was outstanding. Royal Stitch truly lives up to its name.'
    },
    {
      name: 'Priya Sharma',
      role: 'Fashion Designer',
      avatar: 'PS',
      rating: 5,
      review: 'As a fashion designer myself, I am very particular about stitching quality. Royal Stitch exceeded my expectations. The blouse designs they created were innovative and the fitting was impeccable.'
    },
    {
      name: 'Mohammed Ali',
      role: 'Corporate Manager',
      avatar: 'MA',
      rating: 5,
      review: 'I have been getting my suits tailored from Royal Stitch for over 5 years. Every single piece has been perfect. Their home measurement service is incredibly convenient and professional.'
    },
    {
      name: 'Anita Desai',
      role: 'Bride',
      avatar: 'AD',
      rating: 5,
      review: 'My wedding lehenga was a dream come true! The embroidery work was intricate and beautiful. The team was so patient with my requests and delivered exactly what I envisioned.'
    },
    {
      name: 'Vikram Singh',
      role: 'Entrepreneur',
      avatar: 'VS',
      rating: 5,
      review: 'Best tailor in the city, hands down. Fast delivery, perfect fitting, and reasonable prices. I have recommended Royal Stitch to all my friends and colleagues.'
    },
    {
      name: 'Sneha Patel',
      role: 'Doctor',
      avatar: 'SP',
      rating: 5,
      review: 'The kids wear collection is adorable! My children love their custom outfits. The fabric quality is excellent and the designs are so trendy. Will definitely order again.'
    }
  ];

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  private startAutoSlide(): void {
    this.intervalId = setInterval(() => {
      this.next();
    }, 5000);
  }

  private stopAutoSlide(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  next(): void {
    this.currentIndex.update(i => (i + 1) % this.testimonials.length);
  }

  prev(): void {
    this.currentIndex.update(i => (i - 1 + this.testimonials.length) % this.testimonials.length);
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
    this.stopAutoSlide();
    this.startAutoSlide();
  }

  getStars(rating: number): number[] {
    return Array.from({ length: rating }, (_, i) => i);
  }

  get visibleTestimonials(): Testimonial[] {
    const idx = this.currentIndex();
    const len = this.testimonials.length;
    return [
      this.testimonials[idx],
      this.testimonials[(idx + 1) % len],
      this.testimonials[(idx + 2) % len]
    ];
  }
}
