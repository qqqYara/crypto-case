import { createSelector } from '@ngrx/store';

import { CoinMarket } from '../models/crypto.models';
import {
  selectGlobalData,
  selectMarkets,
  selectSelectedCoinId,
} from './crypto.reducer';

export const selectSelectedCoin = createSelector(
  selectMarkets,
  selectSelectedCoinId,
  (markets, selectedCoinId): CoinMarket | null =>
    markets.find((market) => market.id === selectedCoinId) ?? null,
);

export const selectTotalMarketCapUsd = createSelector(
  selectGlobalData,
  (globalData) => globalData?.data.total_market_cap['usd'] ?? 0,
);

export const selectTotalVolumeUsd = createSelector(
  selectGlobalData,
  (globalData) => globalData?.data.total_volume['usd'] ?? 0,
);

export const selectBtcDominance = createSelector(
  selectGlobalData,
  (globalData) => globalData?.data.market_cap_percentage['btc'] ?? 0,
);

export const selectMarketCapChange24h = createSelector(
  selectGlobalData,
  (globalData) => globalData?.data.market_cap_change_percentage_24h_usd ?? 0,
);

export const selectActiveCoins = createSelector(
  selectGlobalData,
  (globalData) => globalData?.data.active_cryptocurrencies ?? 0,
);

export const selectMarketsCount = createSelector(
  selectGlobalData,
  (globalData) => globalData?.data.markets ?? 0,
);

const MOVERS_COUNT = 5;

const changeOf = (market: CoinMarket): number => market.price_change_percentage_24h ?? 0;

const selectMarketsWithChange = createSelector(selectMarkets, (markets): CoinMarket[] =>
  markets.filter((market) => market.price_change_percentage_24h !== null),
);

export const selectTopGainers = createSelector(
  selectMarketsWithChange,
  (markets): CoinMarket[] =>
    [...markets].sort((a, b) => changeOf(b) - changeOf(a)).slice(0, MOVERS_COUNT),
);

export const selectTopLosers = createSelector(
  selectMarketsWithChange,
  (markets): CoinMarket[] =>
    [...markets].sort((a, b) => changeOf(a) - changeOf(b)).slice(0, MOVERS_COUNT),
);

export interface DominanceSlice {
  label: string;
  value: number;
}

export const selectDominanceBreakdown = createSelector(
  selectGlobalData,
  (globalData): DominanceSlice[] => {
    const percentages = globalData?.data.market_cap_percentage ?? {};
    const entries = Object.entries(percentages);
    const top = entries.slice(0, 4);
    const others = 100 - top.reduce((sum, [, value]) => sum + value, 0);

    const slices: DominanceSlice[] = top.map(([label, value]) => ({
      label: label.toUpperCase(),
      value: Number(value.toFixed(2)),
    }));

    if (others > 0.01) {
      slices.push({ label: 'Others', value: Number(others.toFixed(2)) });
    }

    return slices;
  },
);

export {
  selectError,
  selectLastUpdated,
  selectLoading,
  selectMarkets,
  selectSelectedCoinId,
} from './crypto.reducer';
