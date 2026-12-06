import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import { Offer } from '../types/offer';

export const fetchFavoritesAction = createAsyncThunk<Offer[], void, { extra: AxiosInstance }>(
  'favorite/fetchFavorites',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<Offer[]>('/favorite');
    return data;
  }
);

export type ChangeFavoriteStatusData = {
  offerId: string;
  status: number;
};

export const changeFavoriteStatusAction = createAsyncThunk<Offer, ChangeFavoriteStatusData, { extra: AxiosInstance }>(
  'favorite/changeStatus',
  async ({ offerId, status }, { extra: api }) => {
    const { data } = await api.post<Offer>(`/favorite/${offerId}/${status}`);
    return data;
  }
);

type FavoritesState = {
  favoriteOffers: Offer[];
  isFavoritesLoading: boolean;
};

const initialState: FavoritesState = {
  favoriteOffers: [],
  isFavoritesLoading: false,
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavoritesAction.pending, (state) => {
        state.isFavoritesLoading = true;
      })
      .addCase(fetchFavoritesAction.fulfilled, (state, action) => {
        state.favoriteOffers = action.payload;
        state.isFavoritesLoading = false;
      })
      .addCase(fetchFavoritesAction.rejected, (state) => {
        state.isFavoritesLoading = false;
      })
      .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
        if (action.payload.isFavorite) {
          if (!state.favoriteOffers.some((offer) => offer.id === action.payload.id)) {
            state.favoriteOffers.push(action.payload);
          }
        } else {
          state.favoriteOffers = state.favoriteOffers.filter(
            (offer) => offer.id !== action.payload.id
          );
        }
      });
  },
});
