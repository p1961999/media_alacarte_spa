import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-header',
  imports: [],
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  activeSection = 'platform';
  
  navItems = [
    { label: 'The Platform', sectionId: 'platform' },
    { label: 'Features', sectionId: 'features' },
    { label: 'Benefits', sectionId: 'benefits' },
    { label: 'Request a Demo', sectionId: 'demo' },
    { label: 'Contact Us', sectionId: 'contact' },
    { label: 'About Us', sectionId: 'about' },
  ];


  scrollToSection(sectionId: string): void {
    this.activeSection = sectionId;
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
}
