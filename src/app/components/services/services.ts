import {
  AfterViewInit,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  ViewChild,
} from '@angular/core';

interface ServiceCard {
  title: string;
  shortTitle: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.html',
  styleUrl: './services.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Services implements AfterViewInit {
  @ViewChild('servicesSwiper') servicesSwiper?: ElementRef;

  activeIndex = 0;

  services: ServiceCard[] = [
    {
      title: 'Advertisers',
      shortTitle: 'Advertisers',
      description: 'Run & optimize ads across multiple platforms effortlessly.',
      image:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=90',
    },
    {
      title: 'Agencies',
      shortTitle: 'Agencies',
      description:
        'Plan, manage, and scale media campaigns with smarter workflows.',
      image:
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=90',
    },
    {
      title: 'Media Owners',
      shortTitle: 'Media Owners',
      description:
        'Simplify media transactions and maximize inventory performance.',
      image:
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=90',
    },
  ];

  ngAfterViewInit(): void {
    const swiperEl = this.servicesSwiper?.nativeElement;

    if (!swiperEl) {
      return;
    }

    Object.assign(swiperEl, {
      slidesPerView: 'auto',
      spaceBetween: 22,
      centeredSlides: false,
      speed: 600,
      grabCursor: true,
      allowTouchMove: true,
      breakpoints: {
        0: {
          spaceBetween: 14,
        },
        768: {
          spaceBetween: 18,
        },
        1024: {
          spaceBetween: 22,
        },
      },
    });

    swiperEl.initialize();
  }

  selectService(index: number): void {
    this.activeIndex = index;

    const swiper = this.servicesSwiper?.nativeElement?.swiper;

    if (swiper) {
      swiper.slideTo(index);
    }
  }
}