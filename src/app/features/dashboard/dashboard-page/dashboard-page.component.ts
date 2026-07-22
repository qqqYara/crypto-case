import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { interval } from 'rxjs';

import { MarketListComponent } from '../../../shared/crypto/components/market-list/market-list.component';
import { CoingeckoApiService } from '../../../shared/crypto/services/coingecko-api.service';
import { CoinMarketChart, StatCard } from '../../../shared/crypto/models/crypto.models';
import {
  CryptoActions,
  selectActiveCoins,
  selectBtcDominance,
  selectDominanceBreakdown,
  selectError,
  selectLastUpdated,
  selectLoading,
  selectMarketCapChange24h,
  selectMarketsCount,
  selectMarkets,
  selectSelectedCoin,
  selectSelectedCoinId,
  selectTopGainers,
  selectTopLosers,
  selectTotalMarketCapUsd,
  selectTotalVolumeUsd,
} from '../../../shared/crypto/store';
import { DominanceDonutComponent } from '../components/dominance-donut/dominance-donut.component';
import { GlobalBarComponent } from '../components/global-bar/global-bar.component';
import { PriceChartComponent } from '../components/price-chart/price-chart.component';
import { StatCardComponent } from '../components/stat-card/stat-card.component';
import { TopMoversComponent } from '../components/top-movers/top-movers.component';

const REFRESH_INTERVAL_MS = 45_000;

interface ChartRange {
  label: string;
  days: number;
}

const CHART_RANGES: ChartRange[] = [
  { label: '24h', days: 1 },
  { label: '7d', days: 7 },
  { label: '30d', days: 30 },
  { label: '1y', days: 365 },
];

@Component({
  selector: 'app-dashboard-page',
  imports: [
    StatCardComponent,
    MarketListComponent,
    PriceChartComponent,
    TopMoversComponent,
    DominanceDonutComponent,
    GlobalBarComponent,
  ],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPageComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly api: CoingeckoApiService = inject(CoingeckoApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly markets = this.store.selectSignal(selectMarkets);
  readonly selectedCoin = this.store.selectSignal(selectSelectedCoin);
  readonly selectedCoinId = this.store.selectSignal(selectSelectedCoinId);
  readonly loading = this.store.selectSignal(selectLoading);
  readonly error = this.store.selectSignal(selectError);
  readonly totalMarketCap = this.store.selectSignal(selectTotalMarketCapUsd);
  readonly totalVolume = this.store.selectSignal(selectTotalVolumeUsd);
  readonly btcDominance = this.store.selectSignal(selectBtcDominance);
  readonly marketCapChange = this.store.selectSignal(selectMarketCapChange24h);
  readonly activeCoins = this.store.selectSignal(selectActiveCoins);
  readonly marketsCount = this.store.selectSignal(selectMarketsCount);
  readonly topGainers = this.store.selectSignal(selectTopGainers);
  readonly topLosers = this.store.selectSignal(selectTopLosers);
  readonly dominance = this.store.selectSignal(selectDominanceBreakdown);
  readonly lastUpdated = this.store.selectSignal(selectLastUpdated);

  readonly chartLoading = signal(false);
  readonly chartData = signal<CoinMarketChart | null>(null);

  readonly ranges = CHART_RANGES;
  readonly selectedRange = signal<ChartRange>(CHART_RANGES[1]);

  readonly lastUpdatedLabel = computed(() => {
    const timestamp = this.lastUpdated();
    if (!timestamp) {
      return null;
    }
    return new Date(timestamp).toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  });

  readonly statCards = computed<StatCard[]>(() => [
    {
      label: 'Total Market Cap',
      value: this.formatCurrency(this.totalMarketCap()),
      change: this.marketCapChange(),
    },
    {
      label: '24h Volume',
      value: this.formatCurrency(this.totalVolume()),
    },
    {
      label: 'BTC Dominance',
      value: `${this.btcDominance().toFixed(1)}%`,
    },
    {
      label: 'Active Coins',
      value: this.activeCoins().toLocaleString(),
    },
  ]);

  constructor() {
    effect(() => {
      const coinId = this.selectedCoinId();
      const markets = this.markets();
      const range = this.selectedRange();

      if (!coinId || !markets.length || this.loading()) {
        return;
      }

      this.loadChart(coinId, range.days);
    });

    interval(REFRESH_INTERVAL_MS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.store.dispatch(CryptoActions.loadDashboardData()));
  }

  ngOnInit(): void {
    this.store.dispatch(CryptoActions.loadDashboardData());
  }

  onSelectCoin(coinId: string): void {
    this.store.dispatch(CryptoActions.selectCoin({ coinId }));
  }

  onRetry(): void {
    this.store.dispatch(CryptoActions.loadDashboardData());
  }

  onSelectRange(range: ChartRange): void {
    this.selectedRange.set(range);
  }

  private loadChart(coinId: string, days: number): void {
    this.chartLoading.set(true);
    this.api.getCoinMarketChart(coinId, 'usd', days).subscribe({
      next: (data: CoinMarketChart) => {
        this.chartData.set(data);
        this.chartLoading.set(false);
      },
      error: () => {
        this.chartData.set(null);
        this.chartLoading.set(false);
      },
    });
  }

  private formatCurrency(value: number): string {
    return value.toLocaleString(undefined, {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 2,
    });
  }
}
