import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarqueeStrip } from './marquee-strip';

describe('MarqueeStrip', () => {
  let component: MarqueeStrip;
  let fixture: ComponentFixture<MarqueeStrip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarqueeStrip]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarqueeStrip);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
