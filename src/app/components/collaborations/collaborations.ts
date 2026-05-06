import { Component } from '@angular/core';

interface StatItem {
  value: string;
  label: string;
}

@Component({
  selector: 'app-collaborations',
  imports: [],
  standalone: true,
  templateUrl: './collaborations.html',
  styleUrl: './collaborations.scss',
})
export class Collaborations {
  stats: StatItem[] = [
    { value: '110+', label: 'Top Agencies Trust Media LaCarte' },
    { value: '1M', label: 'Advertisers Reaching The Right Audience' },
    { value: '98.99%', label: 'Seamless Media Transactions For Owners' },
  ];
}
