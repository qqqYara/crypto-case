import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';

import { WatchlistService } from '../../../core/watchlist/watchlist.service';
import { MarketListComponent } from '../../../shared/crypto/components/market-list/market-list.component';
import { CryptoActions, selectLoading, selectMarkets } from '../../../shared/crypto/store';

@Component({
  selector: 'app-favorites-page',
  imports: [MarketListComponent, RouterLink],
  templateUrl: './favorites-page.component.html',
  styleUrl: './favorites-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FavoritesPageComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private readonly watchlist = inject(WatchlistService);

  readonly markets = this.store.selectSignal(selectMarkets);
  readonly loading = this.store.selectSignal(selectLoading);
  readonly favoritesCount = this.watchlist.count;

  readonly hasFavorites = computed(() => this.favoritesCount() > 0);

  ngOnInit(): void {
    if (!this.markets().length) {
      this.store.dispatch(CryptoActions.loadDashboardData());
    }
  }

  onSelectCoin(coinId: string): void {
    this.store.dispatch(CryptoActions.selectCoin({ coinId }));
    void this.router.navigate(['/']);
  }
}
