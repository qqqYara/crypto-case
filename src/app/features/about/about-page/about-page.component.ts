import { ChangeDetectionStrategy, Component } from '@angular/core';

interface TechItem {
  name: string;
  description: string;
}

@Component({
  selector: 'app-about-page',
  imports: [],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPageComponent {
  readonly stack: TechItem[] = [
    { name: 'Angular 20', description: 'Standalone components, signals & lazy-loaded feature routes' },
    { name: 'NgRx', description: 'Store + Effects for predictable crypto market state' },
    { name: 'Tailwind CSS v4', description: 'Utility-first styling with a custom brand + dark mode' },
    { name: 'ApexCharts', description: 'Price trend, sparklines & market dominance charts' },
    { name: 'TypeScript', description: 'End-to-end type safety across the app' },
    { name: 'Jest & Playwright', description: 'Unit tests and end-to-end coverage' },
  ];

  readonly features: string[] = [
    'Live market overview with total cap, volume & BTC dominance',
    'Interactive 7-day / 30-day / 1-year price charts',
    'Top gainers & losers with inline sparklines',
    'Searchable market list with a persisted favorites watchlist',
    'Light / dark theme and on-demand data refresh',
  ];
}
