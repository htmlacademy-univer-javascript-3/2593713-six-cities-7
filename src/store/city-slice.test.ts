import { describe, expect, it } from 'vitest';
import { citySlice, changeCity, fetchOffers } from './city-slice';
import { changeFavoriteStatusAction } from './favorites-slice';
import { makeOffer } from '../mocks/test-data';

describe('citySlice', () => {
  it('should return the initial state', () => {
    expect(citySlice.reducer(undefined, { type: 'unknown' })).toEqual({
      city: 'Paris',
      offers: [],
      isOffersLoading: false,
    });
  });

  it('should change the city', () => {
    const state = citySlice.reducer(citySlice.getInitialState(), changeCity('Amsterdam'));
    expect(state.city).toBe('Amsterdam');
  });

  it('should set isOffersLoading on pending', () => {
    const state = citySlice.reducer(
      citySlice.getInitialState(),
      fetchOffers.pending('request-id', undefined)
    );
    expect(state.isOffersLoading).toBe(true);
  });

  it('should load offers and clear loading on fulfilled', () => {
    const offers = [makeOffer('1'), makeOffer('2')];
    const state = citySlice.reducer(
      { city: 'Paris', offers: [], isOffersLoading: true },
      fetchOffers.fulfilled(offers, 'request-id', undefined)
    );
    expect(state.offers).toEqual(offers);
    expect(state.isOffersLoading).toBe(false);
  });

  it('should clear loading on rejected', () => {
    const state = citySlice.reducer(
      { city: 'Paris', offers: [], isOffersLoading: true },
      fetchOffers.rejected(new Error('error'), 'request-id', undefined)
    );
    expect(state.isOffersLoading).toBe(false);
  });

  it('should update an offer when its favorite status changes', () => {
    const before = makeOffer('1', false);
    const after = makeOffer('1', true);
    const state = citySlice.reducer(
      { city: 'Paris', offers: [before], isOffersLoading: false },
      changeFavoriteStatusAction.fulfilled(after, 'request-id', { offerId: '1', status: 1 })
    );
    expect(state.offers[0].isFavorite).toBe(true);
  });
});
