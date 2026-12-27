import { describe, expect, it } from 'vitest';
import {
  offerSlice,
  fetchOfferAction,
  fetchNearbyOffersAction,
  fetchCommentsAction,
  postCommentAction,
} from './offer-slice';
import { changeFavoriteStatusAction } from './favorites-slice';
import { makeOffer, makeComment } from '../mocks/test-data';

describe('offerSlice', () => {
  it('should return the initial state', () => {
    expect(offerSlice.reducer(undefined, { type: 'unknown' })).toEqual({
      offer: null,
      isOfferLoading: true,
      nearbyOffers: [],
      comments: [],
    });
  });

  it('should set isOfferLoading on pending', () => {
    const state = offerSlice.reducer(
      offerSlice.getInitialState(),
      fetchOfferAction.pending('request-id', '1')
    );
    expect(state.isOfferLoading).toBe(true);
  });

  it('should load the offer and clear loading on fulfilled', () => {
    const offer = makeOffer('1');
    const state = offerSlice.reducer(
      { ...offerSlice.getInitialState(), isOfferLoading: true },
      fetchOfferAction.fulfilled(offer, 'request-id', '1')
    );
    expect(state.offer).toEqual(offer);
    expect(state.isOfferLoading).toBe(false);
  });

  it('should clear loading on rejected', () => {
    const state = offerSlice.reducer(
      { ...offerSlice.getInitialState(), isOfferLoading: true },
      fetchOfferAction.rejected(new Error('error'), 'request-id', '1')
    );
    expect(state.isOfferLoading).toBe(false);
  });

  it('should load nearby offers', () => {
    const nearby = [makeOffer('2'), makeOffer('3')];
    const state = offerSlice.reducer(
      offerSlice.getInitialState(),
      fetchNearbyOffersAction.fulfilled(nearby, 'request-id', '1')
    );
    expect(state.nearbyOffers).toEqual(nearby);
  });

  it('should load comments', () => {
    const comments = [makeComment('1'), makeComment('2')];
    const state = offerSlice.reducer(
      offerSlice.getInitialState(),
      fetchCommentsAction.fulfilled(comments, 'request-id', '1')
    );
    expect(state.comments).toEqual(comments);
  });

  it('should add a new comment to the beginning of the list', () => {
    const existing = makeComment('1');
    const created = makeComment('2', 'A brand new comment.');
    const state = offerSlice.reducer(
      { ...offerSlice.getInitialState(), comments: [existing] },
      postCommentAction.fulfilled(created, 'request-id', {
        offerId: '1',
        comment: created.comment,
        rating: created.rating,
      })
    );
    expect(state.comments).toHaveLength(2);
    expect(state.comments[0]).toEqual(created);
  });

  it('should update the current offer when its favorite status changes', () => {
    const offer = makeOffer('1', false);
    const updated = makeOffer('1', true);
    const state = offerSlice.reducer(
      { ...offerSlice.getInitialState(), offer },
      changeFavoriteStatusAction.fulfilled(updated, 'request-id', { offerId: '1', status: 1 })
    );
    expect(state.offer?.isFavorite).toBe(true);
  });
});
