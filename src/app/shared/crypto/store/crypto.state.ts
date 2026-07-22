import { CoinMarket, GlobalMarketData } from '../models/crypto.models';

export const cryptoFeatureKey = 'crypto';

export interface CryptoState {
  markets: CoinMarket[];
  globalData: GlobalMarketData | null;
  selectedCoinId: string | null;
  loading: boolean;
  error: string | null;
  lastUpdated: number | null;
}

export const initialCryptoState: CryptoState = {
  markets: [],
  globalData: null,
  selectedCoinId: 'bitcoin',
  loading: false,
  error: null,
  lastUpdated: null,
};
