import { offers, Offer } from '../mocks/offers';
import { Action } from './action';

export type MainState = {
  city: string;
  offers: Offer[];
};

const initialState: MainState = {
  city: 'Paris',
  offers,
};

const reducer = (state: MainState = initialState, action: Action): MainState => {
  switch (action.type) {
    case 'main/changeCity':
      return {
        ...state,
        city: action.payload,
      };
    case 'main/loadOffers':
      return {
        ...state,
        offers: action.payload,
      };
    default:
      return state;
  }
};

export const getCity = (state: MainState): string => state.city;

export const getOffers = (state: MainState): Offer[] => state.offers;

export const getOffersByCity = (state: MainState): Offer[] =>
  state.offers.filter((offer) => offer.city === state.city);

export { initialState, reducer };
