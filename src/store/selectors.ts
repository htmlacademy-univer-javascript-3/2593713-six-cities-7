import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './index';
import { Offer } from '../types/offer';
import { Comment } from '../types/comment';
import { User, AuthorizationStatus } from '../types/authorization';
import { CityName } from '../constants';

export const selectCity = (state: RootState): CityName => state.city.city;

export const selectOffers = (state: RootState): Offer[] => state.city.offers;

export const selectIsOffersLoading = (state: RootState): boolean => state.city.isOffersLoading;

export const selectOffer = (state: RootState): Offer | null => state.offer.offer;

export const selectIsOfferLoading = (state: RootState): boolean => state.offer.isOfferLoading;

export const selectNearbyOffers = (state: RootState): Offer[] => state.offer.nearbyOffers;

export const selectComments = (state: RootState): Comment[] => state.offer.comments;

export const selectSortedComments = createSelector([selectComments], (comments) =>
  [...comments]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, 10)
);

export const selectAuthorizationStatus = (state: RootState): AuthorizationStatus =>
  state.user.authorizationStatus;

export const selectUser = (state: RootState): User | null => state.user.user;

export const selectFavoriteOffers = (state: RootState): Offer[] => state.favorites.favoriteOffers;

export const selectIsFavoritesLoading = (state: RootState): boolean => state.favorites.isFavoritesLoading;

export const selectOffersByCity = createSelector(
  [selectOffers, selectCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city)
);

export const selectFavoriteCount = createSelector(
  [selectOffers],
  (offers) => offers.filter((offer) => offer.isFavorite).length
);
