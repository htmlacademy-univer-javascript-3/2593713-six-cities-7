import { configureStore } from '@reduxjs/toolkit';
import { citySlice } from './city-slice';
import { offerSlice } from './offer-slice';
import { userSlice } from './user-slice';
import { favoritesSlice } from './favorites-slice';
import { createAPI } from '../api';

const api = createAPI();

export const store = configureStore({
  reducer: {
    city: citySlice.reducer,
    offer: offerSlice.reducer,
    user: userSlice.reducer,
    favorites: favoritesSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: { extraArgument: api },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
