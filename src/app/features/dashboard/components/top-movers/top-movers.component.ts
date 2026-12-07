import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { CoinMarket } from '../../../../shared/crypto/models/crypto.models';

@Component({
  selector: 'app-top-movers',
  imports: [],
  templateUrl: './top-movers.component.html',
  styleUrl: './top-movers.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopMoversComponent {
  readonly gainers = input.required<CoinMarket[]>();
  readonly losers = input.required<CoinMarket[]>();

  readonly selectCoin = output<string>();

  onSelect(coinId: string): void {
    this.selectCoin.emit(coinId);
  }

  formatPercent(value: number | null): string {
    if (value === null) {
      return '—';
    }
    const prefix = value >= 0 ? '+' : '';
    return `${prefix}${value.toFixed(2)}%`;
  }

  formatPrice(value: number): string {
    return value.toLocaleString(undefined, {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: value < 1 ? 6 : 2,
    });
  }
}
