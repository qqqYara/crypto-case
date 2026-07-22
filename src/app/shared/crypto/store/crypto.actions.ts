import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { CoinMarket, GlobalMarketData } from '../models/crypto.models';

export const CryptoActions = createActionGroup({
  source: 'Crypto',
  events: {
    'Load Dashboard Data': emptyProps(),
    'Load Dashboard Data Success': props<{
      markets: CoinMarket[];
      globalData: GlobalMarketData;
    }>(),
    'Load Dashboard Data Failure': props<{ error: string }>(),
    'Select Coin': props<{ coinId: string }>(),
  },
});
