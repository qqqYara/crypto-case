import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexFill,
  ApexGrid,
  ApexStroke,
  ApexTooltip,
  ApexXAxis,
  ApexYAxis,
  NgApexchartsModule,
} from 'ng-apexcharts';

import { ThemeService } from '../../../../core/theme/theme.service';
import { CoinMarketChart } from '../../../../shared/crypto/models/crypto.models';

const BRAND = '#f16913';

@Component({
  selector: 'app-price-chart',
  imports: [NgApexchartsModule],
  templateUrl: './price-chart.component.html',
  styleUrl: './price-chart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceChartComponent {
  private readonly theme = inject(ThemeService);

  readonly chartData = input<CoinMarketChart | null>(null);
  readonly coinName = input<string>('');

  readonly hasData = computed(() => (this.chartData()?.prices.length ?? 0) > 0);

  readonly series = computed<ApexAxisChartSeries>(() => {
    const prices = this.chartData()?.prices ?? [];
    return [
      {
        name: this.coinName() || 'Price',
        data: prices.map(([timestamp, price]) => ({ x: timestamp, y: price })),
      },
    ];
  });

  readonly chart: ApexChart = {
    type: 'area',
    height: 320,
    fontFamily: 'inherit',
    toolbar: { show: false },
    zoom: { enabled: false },
    animations: { enabled: true },
  };

  readonly stroke: ApexStroke = {
    curve: 'smooth',
    width: 2.5,
    colors: [BRAND],
  };

  readonly fill: ApexFill = {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.35,
      opacityTo: 0,
      stops: [0, 100],
      colorStops: [
        { offset: 0, color: BRAND, opacity: 0.35 },
        { offset: 100, color: BRAND, opacity: 0 },
      ],
    },
  };

  readonly dataLabels: ApexDataLabels = { enabled: false };

  readonly grid = computed<ApexGrid>(() => ({
    borderColor: this.isDark() ? '#262626' : '#e5e5e5',
    strokeDashArray: 4,
    padding: { left: 8, right: 8 },
  }));

  readonly xaxis = computed<ApexXAxis>(() => ({
    type: 'datetime',
    labels: { style: { colors: this.axisColor() } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  }));

  readonly yaxis = computed<ApexYAxis>(() => ({
    labels: {
      style: { colors: this.axisColor() },
      formatter: (value: number) =>
        value.toLocaleString(undefined, {
          style: 'currency',
          currency: 'USD',
          notation: 'compact',
          maximumFractionDigits: 2,
        }),
    },
  }));

  readonly tooltip = computed<ApexTooltip>(() => ({
    theme: this.isDark() ? 'dark' : 'light',
    x: { format: 'dd MMM HH:mm' },
    y: {
      formatter: (value: number) =>
        value.toLocaleString(undefined, { style: 'currency', currency: 'USD' }),
    },
  }));

  readonly colors = [BRAND];

  private isDark(): boolean {
    return this.theme.mode() === 'dark';
  }

  private axisColor(): string {
    return this.isDark() ? '#a3a3a3' : '#737373';
  }
}
