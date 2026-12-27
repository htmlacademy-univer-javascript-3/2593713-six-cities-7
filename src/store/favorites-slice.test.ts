import { describe, expect, it } from 'vitest';
import { favoritesSlice, fetchFavoritesAction, changeFavoriteStatusAction } from './favorites-slice';
import { makeOffer } from '../mocks/test-data';

describe('favoritesSlice', () => {
  it('should return the initial state', () => {
    expect(favoritesSlice.reducer(undefined, { type: 'unknown' })).toEqual({
      favoriteOffers: [],
      isFavoritesLoading: false,
    });
  });

  it('should set isFavoritesLoading on pending', () => {
    const state = favoritesSlice.reducer(
      favoritesSlice.getInitialState(),
      fetchFavoritesAction.pending('request-id', undefined)
    );
    expect(state.isFavoritesLoading).toBe(true);
  });

  it('should load favorite offers and clear loading on fulfilled', () => {
    const favorite = makeOffer('1', true);
    const state = favoritesSlice.reducer(
      { favoriteOffers: [], isFavoritesLoading: true },
      fetchFavoritesAction.fulfilled([favorite], 'request-id', undefined)
    );
    expect(state.favoriteOffers).toEqual([favorite]);
    expect(state.isFavoritesLoading).toBe(false);
  });

  it('should clear loading on rejected', () => {
    const state = favoritesSlice.reducer(
      { favoriteOffers: [], isFavoritesLoading: true },
      fetchFavoritesAction.rejected(new Error('error'), 'request-id', undefined)
    );
    expect(state.isFavoritesLoading).toBe(false);
  });

  it('should add an offer to favorites when it becomes favorite', () => {
    const favorite = makeOffer('1', true);
    const state = favoritesSlice.reducer(
      { favoriteOffers: [], isFavoritesLoading: false },
      changeFavoriteStatusAction.fulfilled(favorite, 'request-id', { offerId: '1', status: 1 })
    );
    expect(state.favoriteOffers).toEqual([favorite]);
  });

  it('should remove an offer from favorites when it stops being favorite', () => {
    const favorite = makeOffer('1', true);
    const removed = makeOffer('1', false);
    const state = favoritesSlice.reducer(
      { favoriteOffers: [favorite], isFavoritesLoading: false },
      changeFavoriteStatusAction.fulfilled(removed, 'request-id', { offerId: '1', status: 0 })
    );
    expect(state.favoriteOffers).toEqual([]);
  });
});
