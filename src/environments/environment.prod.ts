import { secrets } from './secrets';

export const environment = {
  production: true,
  coingecko: {
    apiUrl: 'https://pro-api.coingecko.com/api/v3',
    apiKey: secrets.coingeckoApiKey,
    apiKeyParam: 'x_cg_pro_api_key',
  },
};
