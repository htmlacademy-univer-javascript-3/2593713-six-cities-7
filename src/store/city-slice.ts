import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import { Offer } from '../types/offer';
import { CityName } from '../constants';
import { changeFavoriteStatusAction } from './favorites-slice';

export const fetchOffers = createAsyncThunk<Offer[], void, { extra: AxiosInstance }>(
  'data/fetchOffers',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<Offer[]>('/offers');
    return data;
  }
);

type CityState = {
  city: CityName;
  offers: Offer[];
  isOffersLoading: boolean;
};

const initialState: CityState = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
};

export const citySlice = createSlice({
  name: 'city',
  initialState,
  reducers: {
    changeCity(state, action: PayloadAction<CityName>) {
      state.city = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffers.pending, (state) => {
        state.isOffersLoading = true;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.offers = action.payload;
        state.isOffersLoading = false;
      })
      .addCase(fetchOffers.rejected, (state) => {
        state.isOffersLoading = false;
      })
      .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
        state.offers = state.offers.map((offer) =>
          offer.id === action.payload.id ? action.payload : offer
        );
      });
  },
});

export const { changeCity } = citySlice.actions;
