import { Offer } from '../mocks/offers';

export const changeCity = (city: string) => ({
  type: 'main/changeCity',
  payload: city,
} as const);

export const loadOffers = (loadedOffers: Offer[]) => ({
  type: 'main/loadOffers',
  payload: loadedOffers,
} as const);

export type Action =
  | ReturnType<typeof changeCity>
  | ReturnType<typeof loadOffers>;
