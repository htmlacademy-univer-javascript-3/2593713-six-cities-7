import { configureStore } from '@reduxjs/toolkit';
import MockAdapter from 'axios-mock-adapter';
import { citySlice } from '../store/city-slice';
import { offerSlice } from '../store/offer-slice';
import { userSlice } from '../store/user-slice';
import { favoritesSlice } from '../store/favorites-slice';
import { createAPI } from '../api';
import { AuthorizationStatus, User } from '../types/authorization';
import { Offer } from '../types/offer';

export const api = createAPI();
export const mockAPI = new MockAdapter(api);

export const createAppStore = (
  authorizationStatus: AuthorizationStatus = AuthorizationStatus.NoAuth,
  user: User | null = null,
  offers: Offer[] = [],
  favoriteOffers: Offer[] = []
) =>
  configureStore({
    reducer: {
      city: citySlice.reducer,
      offer: offerSlice.reducer,
      user: userSlice.reducer,
      favorites: favoritesSlice.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ thunk: { extraArgument: api } }),
    preloadedState: {
      city: { city: 'Paris', offers, isOffersLoading: false },
      offer: { offer: null, isOfferLoading: true, nearbyOffers: [], comments: [] },
      user: { authorizationStatus, user },
      favorites: { favoriteOffers, isFavoritesLoading: false },
    },
  });
