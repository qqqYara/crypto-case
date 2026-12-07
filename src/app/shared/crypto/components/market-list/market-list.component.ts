import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';

import { WatchlistService } from '../../../../core/watchlist/watchlist.service';
import { CoinMarket } from '../../models/crypto.models';
import { SparklineComponent } from '../sparkline/sparkline.component';

@Component({
  selector: 'app-market-list',
  imports: [SparklineComponent],
  templateUrl: './market-list.component.html',
  styleUrl: './market-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MarketListComponent {
  private readonly watchlist = inject(WatchlistService);

  readonly markets = input.required<CoinMarket[]>();
  readonly selectedCoinId = input<string | null>(null);
  readonly loading = input<boolean>(false);
  /** When true, always show favorites only and hide the favorites toggle. */
  readonly forceFavorites = input<boolean>(false);

  readonly selectCoin = output<string>();

  readonly query = signal('');
  readonly favoritesOnly = signal(false);
  readonly favoritesCount = this.watchlist.count;

  readonly effectiveFavoritesOnly = computed(
    () => this.forceFavorites() || this.favoritesOnly(),
  );

  readonly filteredMarkets = computed<CoinMarket[]>(() => {
    const term = this.query().trim().toLowerCase();
    const favoritesOnly = this.effectiveFavoritesOnly();
    const favorites = this.watchlist.favorites();

    return this.markets().filter((market) => {
      if (favoritesOnly && !favorites.has(market.id)) {
        return false;
      }
      if (!term) {
        return true;
      }
      return (
        market.name.toLowerCase().includes(term) ||
        market.symbol.toLowerCase().includes(term)
      );
    });
  });

  readonly emptyMessage = computed(() => {
    if (this.query().trim()) {
      return 'No coins match your search.';
    }
    if (this.effectiveFavoritesOnly()) {
      return 'No favorites yet — tap the star on any coin to add it.';
    }
    return 'No market data available.';
  });

  onSearch(value: string): void {
    this.query.set(value);
  }

  toggleFavoritesFilter(): void {
    this.favoritesOnly.update((value) => !value);
  }

  onSelect(coinId: string): void {
    this.selectCoin.emit(coinId);
  }

  onToggleFavorite(event: Event, coinId: string): void {
    event.stopPropagation();
    this.watchlist.toggle(coinId);
  }

  isFavorite(coinId: string): boolean {
    return this.watchlist.isFavorite(coinId);
  }

  formatPrice(value: number): string {
    return value.toLocaleString(undefined, {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: value < 1 ? 6 : 2,
    });
  }

  formatPercent(value: number | null): string {
    if (value === null) {
      return '—';
    }
    const prefix = value >= 0 ? '+' : '';
    return `${prefix}${value.toFixed(2)}%`;
  }
}
