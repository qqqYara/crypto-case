import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-global-bar',
  imports: [],
  templateUrl: './global-bar.component.html',
  styleUrl: './global-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlobalBarComponent {
  readonly activeCoins = input<number>(0);
  readonly marketsCount = input<number>(0);
  readonly marketCapChange = input<number>(0);

  readonly activeCoinsLabel = computed(() => this.activeCoins().toLocaleString());
  readonly marketsLabel = computed(() => this.marketsCount().toLocaleString());

  readonly changeLabel = computed(() => {
    const change = this.marketCapChange();
    const prefix = change >= 0 ? '+' : '';
    return `${prefix}${change.toFixed(2)}%`;
  });

  readonly changeIsPositive = computed(() => this.marketCapChange() >= 0);
}
