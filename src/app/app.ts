import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Services } from './components/services/services';
import { Solutions } from './components/solutions/solutions';
import { Collaborations } from './components/collaborations/collaborations';
import { Cta } from './components/cta/cta';
import { Footer } from './components/footer/footer';
import { MarqueeStrip } from './components/marquee-strip/marquee-strip';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    Hero,
    Services,
    Solutions,
    Collaborations,
    Cta,
    Footer,
    MarqueeStrip
],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App{}