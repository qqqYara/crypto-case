import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { environment } from '../../../../environments/environment';
import {
  CoinMarket,
  CoinMarketChart,
  GlobalMarketData,
} from '../models/crypto.models';

@Injectable({ providedIn: 'root' })
export class CoingeckoApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.coingecko.apiUrl;

  getMarkets(currency = 'usd', perPage = 50): Observable<CoinMarket[]> {
    return this.http
      .get<CoinMarket[]>(`${this.baseUrl}/coins/markets`, {
        params: {
          vs_currency: currency,
          order: 'market_cap_desc',
          per_page: perPage.toString(),
          page: '1',
          sparkline: 'true',
          price_change_percentage: '24h',
        },
      })
      .pipe(catchError(this.handleError));
  }

  getCoinMarketChart(
    coinId: string,
    currency = 'usd',
    days = 7,
  ): Observable<CoinMarketChart> {
    return this.http
      .get<CoinMarketChart>(`${this.baseUrl}/coins/${coinId}/market_chart`, {
        params: {
          vs_currency: currency,
          days: days.toString(),
        },
      })
      .pipe(catchError(this.handleError));
  }

  getGlobalData(): Observable<GlobalMarketData> {
    return this.http
      .get<GlobalMarketData>(`${this.baseUrl}/global`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    const message =
      error.error?.error ??
      error.error?.status?.error_message ??
      error.message ??
      'Unexpected API error';

    return throwError(() => ({
      status: error.status,
      message,
    }));
  }
}
