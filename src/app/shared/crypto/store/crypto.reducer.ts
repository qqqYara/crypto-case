import { createFeature, createReducer, on } from '@ngrx/store';

import { CryptoActions } from './crypto.actions';
import { initialCryptoState } from './crypto.state';

export const cryptoFeature = createFeature({
  name: 'crypto',
  reducer: createReducer(
    initialCryptoState,
    on(CryptoActions.loadDashboardData, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(CryptoActions.loadDashboardDataSuccess, (state, { markets, globalData }) => ({
      ...state,
      markets,
      globalData,
      loading: false,
      error: null,
      lastUpdated: Date.now(),
    })),
    on(CryptoActions.loadDashboardDataFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    })),
    on(CryptoActions.selectCoin, (state, { coinId }) => ({
      ...state,
      selectedCoinId: coinId,
    })),
  ),
});

export const {
  name: cryptoFeatureKey,
  reducer: cryptoReducer,
  selectCryptoState,
  selectMarkets,
  selectGlobalData,
  selectSelectedCoinId,
  selectLoading,
  selectError,
  selectLastUpdated,
} = cryptoFeature;
