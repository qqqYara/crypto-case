import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexStroke,
  NgApexchartsModule,
} from 'ng-apexcharts';

const BRAND = '#f16913';
const MUTED = '#a3a3a3';

@Component({
  selector: 'app-sparkline',
  imports: [NgApexchartsModule],
  templateUrl: './sparkline.component.html',
  styleUrl: './sparkline.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SparklineComponent {
  readonly data = input<number[]>([]);
  readonly positive = input<boolean>(true);
  readonly width = input<number>(120);

  readonly hasData = computed(() => this.data().length > 1);

  readonly series = computed<ApexAxisChartSeries>(() => [
    { name: 'price', data: this.data() },
  ]);

  readonly color = computed(() => (this.positive() ? BRAND : MUTED));

  readonly chart = computed<ApexChart>(() => ({
    type: 'line',
    height: 40,
    width: this.width(),
    sparkline: { enabled: true },
    animations: { enabled: false },
  }));

  readonly stroke: ApexStroke = { curve: 'smooth', width: 2 };

  readonly tooltip = { enabled: false } as const;
}
