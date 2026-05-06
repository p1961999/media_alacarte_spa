import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

interface FeatureCard {
  title: string;
  description: string;
  highlighted?: boolean;
}

@Component({
  selector: 'app-solutions',
  imports: [MatIconModule],
  standalone: true,
  templateUrl: './solutions.html',
  styleUrl: './solutions.scss',
})
export class Solutions {
  campaignCard = {
    icon: 'campaign',
    title: 'Campaign Planning',
    description:
      'Plan and optimize your ad campaigns with data-driven insights and seamless collaboration for maximum impact.',
  };

  bottomCards = [
    {
      icon: 'smart_display',
      title: 'Media Buying',
      description:
        'Effortlessly book media slots with AI-powered automation, ensuring cost efficiency and better reach.',
      highlighted: false,
    },
    {
      icon: 'ad_units',
      title: 'Ad Distribution',
      description:
        'Distribute ads across multiple channels while ensuring precise targeting and real-time tracking.',
      highlighted: true,
    },
    {
      icon: 'insert_chart_outlined',
      title: 'Performance Analytics',
      description:
        'Gain actionable insights with real-time performance tracking to maximize your ROI and refine future strategies..',
      highlighted: false,
    },
  ];
}
