import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const apiKeyInterceptor: HttpInterceptorFn = (req, next) => {
  const apiKey = environment.coingecko.apiKey;

  if (!apiKey || apiKey === 'YOUR_COINGECKO_API_KEY') {
    return next(req);
  }

  // Authenticate via query param (not a header) so browser requests stay
  // "simple" and avoid a CORS preflight the public CoinGecko API rejects.
  return next(
    req.clone({
      setParams: {
        [environment.coingecko.apiKeyParam]: apiKey,
      },
    }),
  );
};
