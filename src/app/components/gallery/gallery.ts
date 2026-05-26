import { Component, signal } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
interface GalleryItem {
  src: string;
  alt: string;
  category: string;
  title: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class GalleryComponent {
  activeFilter = signal('all');
  lightboxImage = signal<GalleryItem | null>(null);

  categories = ['all', 'men', 'women', 'wedding', 'traditional'];

  galleryItems: GalleryItem[] = [
    { src: 'images/gallery-suit.png', alt: 'Premium Navy Bespoke Suit', category: 'men', title: 'Navy Bespoke Suit' },
    { src: 'images/gallery-wedding.png', alt: 'Elegant Bridal Wedding Dress', category: 'wedding', title: 'Bridal Gown' },
    { src: 'images/gallery-sherwani.png', alt: 'Royal Gold Sherwani', category: 'traditional', title: 'Royal Sherwani' },
    { src: 'images/gallery-blouse.png', alt: 'Designer Embroidered Blouse', category: 'women', title: 'Designer Blouse' },
    { src: 'images/gallery-suit.png', alt: 'Classic Black Tuxedo', category: 'men', title: 'Classic Tuxedo' },
    { src: 'images/gallery-wedding.png', alt: 'Wedding Reception Outfit', category: 'wedding', title: 'Reception Outfit' },
  ];

  get filteredItems(): GalleryItem[] {
    const filter = this.activeFilter();
    if (filter === 'all') return this.galleryItems;
    return this.galleryItems.filter(item => item.category === filter);
  }

  setFilter(category: string): void {
    this.activeFilter.set(category);
  }

  openLightbox(item: GalleryItem): void {
    this.lightboxImage.set(item);
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxImage.set(null);
    document.body.style.overflow = '';
  }
}
