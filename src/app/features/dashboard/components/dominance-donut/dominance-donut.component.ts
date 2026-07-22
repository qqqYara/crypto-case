import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import {
  ApexChart,
  ApexDataLabels,
  ApexLegend,
  ApexPlotOptions,
  ApexStroke,
  ApexTooltip,
  NgApexchartsModule,
} from 'ng-apexcharts';

import { ThemeService } from '../../../../core/theme/theme.service';
import { DominanceSlice } from '../../../../shared/crypto/store';

const PALETTE = ['#f16913', '#f4832f', '#f79c63', '#fac29b', '#d1550a'];

@Component({
  selector: 'app-dominance-donut',
  imports: [NgApexchartsModule],
  templateUrl: './dominance-donut.component.html',
  styleUrl: './dominance-donut.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DominanceDonutComponent {
  private readonly theme = inject(ThemeService);

  readonly slices = input<DominanceSlice[]>([]);

  readonly hasData = computed(() => this.slices().length > 0);
  readonly series = computed(() => this.slices().map((slice) => slice.value));
  readonly labels = computed(() => this.slices().map((slice) => slice.label));
  readonly colors = PALETTE;

  readonly chart: ApexChart = {
    type: 'donut',
    height: 280,
    fontFamily: 'inherit',
    animations: { enabled: true },
  };

  readonly stroke = computed<ApexStroke>(() => ({
    colors: [this.isDark() ? '#171717' : '#ffffff'],
    width: 2,
  }));

  readonly dataLabels: ApexDataLabels = {
    enabled: true,
    formatter: (value: number) => `${value.toFixed(1)}%`,
  };

  readonly plotOptions: ApexPlotOptions = {
    pie: {
      donut: {
        size: '68%',
        labels: {
          show: true,
          total: { show: true, label: 'Coins', formatter: () => 'Market' },
        },
      },
    },
  };

  readonly legend = computed<ApexLegend>(() => ({
    position: 'bottom',
    labels: { colors: this.isDark() ? '#a3a3a3' : '#525252' },
  }));

  readonly tooltip = computed<ApexTooltip>(() => ({
    theme: this.isDark() ? 'dark' : 'light',
    y: { formatter: (value: number) => `${value.toFixed(2)}%` },
  }));

  private isDark(): boolean {
    return this.theme.mode() === 'dark';
  }
}
