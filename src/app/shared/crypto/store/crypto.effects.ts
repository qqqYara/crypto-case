import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, forkJoin, map, of, switchMap } from 'rxjs';

import { CoingeckoApiService } from '../services/coingecko-api.service';
import { CryptoActions } from './crypto.actions';

@Injectable()
export class CryptoEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(CoingeckoApiService);

  loadDashboardData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CryptoActions.loadDashboardData),
      switchMap(() =>
        forkJoin({
          markets: this.api.getMarkets(),
          globalData: this.api.getGlobalData(),
        }).pipe(
          map(({ markets, globalData }) =>
            CryptoActions.loadDashboardDataSuccess({ markets, globalData }),
          ),
          catchError((error: { message?: string }) =>
            of(
              CryptoActions.loadDashboardDataFailure({
                error: error.message ?? 'Failed to load dashboard data',
              }),
            ),
          ),
        ),
      ),
    ),
  );
}
