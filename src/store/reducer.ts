import { createReducer } from '@reduxjs/toolkit';
import { Offer } from '../mocks/offers';
import { CityName } from '../constants';
import { changeCity, loadOffers } from './action';

type InitialState = {
  city: CityName;
  offers: Offer[];
};

const initialState: InitialState = {
  city: 'Paris',
  offers: [],
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(loadOffers, (state, action) => {
      state.offers = action.payload;
    });
});

export { reducer };
