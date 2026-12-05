import { createReducer } from '@reduxjs/toolkit';
import { Offer } from '../types/offer';
import { CityName } from '../constants';
import { changeCity, fetchOffers } from './action';

type InitialState = {
  city: CityName;
  offers: Offer[];
  isOffersLoading: boolean;
};

const initialState: InitialState = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(fetchOffers.pending, (state) => {
      state.isOffersLoading = true;
    })
    .addCase(fetchOffers.fulfilled, (state, action) => {
      state.offers = action.payload;
      state.isOffersLoading = false;
    })
    .addCase(fetchOffers.rejected, (state) => {
      state.isOffersLoading = false;
    });
});

export { reducer };
