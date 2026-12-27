import { describe, expect, it, beforeEach } from 'vitest';
import thunk from 'redux-thunk';
import MockAdapter from 'axios-mock-adapter';
import { configureMockStore } from '@jedmao/redux-mock-store';
import { createAPI } from '../api';
import { fetchOffers } from './city-slice';
import {
  fetchOfferAction,
  fetchNearbyOffersAction,
  fetchCommentsAction,
  postCommentAction,
} from './offer-slice';
import { fetchFavoritesAction, changeFavoriteStatusAction } from './favorites-slice';
import { makeOffer, makeComment } from '../mocks/test-data';

const api = createAPI();
const mockAPI = new MockAdapter(api);
const middlewares = [thunk.withExtraArgument(api)];
const mockStore = configureMockStore(middlewares);

const runAction = (store: ReturnType<typeof mockStore>, action: unknown) =>
  store.dispatch(action as never) as unknown as Promise<void>;

describe('async actions', () => {
  beforeEach(() => {
    mockAPI.reset();
  });

  it('should load the list of offers', async () => {
    const offers = [makeOffer('1'), makeOffer('2')];
    mockAPI.onGet('/offers').reply(200, offers);

    const store = mockStore();
    await runAction(store, fetchOffers());

    expect(store.getActions()).toEqual([
      expect.objectContaining({ type: fetchOffers.pending.type }),
      expect.objectContaining({ type: fetchOffers.fulfilled.type, payload: offers }),
    ]);
  });

  it('should load a single offer', async () => {
    const offer = makeOffer('1');
    mockAPI.onGet('/offers/1').reply(200, offer);

    const store = mockStore();
    await runAction(store, fetchOfferAction('1'));

    expect(store.getActions()).toEqual([
      expect.objectContaining({ type: fetchOfferAction.pending.type }),
      expect.objectContaining({ type: fetchOfferAction.fulfilled.type, payload: offer }),
    ]);
  });

  it('should load nearby offers', async () => {
    const nearby = [makeOffer('2')];
    mockAPI.onGet('/offers/1/nearby').reply(200, nearby);

    const store = mockStore();
    await runAction(store, fetchNearbyOffersAction('1'));

    expect(store.getActions()).toEqual([
      expect.objectContaining({ type: fetchNearbyOffersAction.pending.type }),
      expect.objectContaining({ type: fetchNearbyOffersAction.fulfilled.type, payload: nearby }),
    ]);
  });

  it('should load comments', async () => {
    const comments = [makeComment('1')];
    mockAPI.onGet('/offers/1/comments').reply(200, comments);

    const store = mockStore();
    await runAction(store, fetchCommentsAction('1'));

    expect(store.getActions()).toEqual([
      expect.objectContaining({ type: fetchCommentsAction.pending.type }),
      expect.objectContaining({ type: fetchCommentsAction.fulfilled.type, payload: comments }),
    ]);
  });

  it('should post a comment', async () => {
    const created = makeComment('3', 'Great place to stay!');
    mockAPI.onPost('/comments/1').reply(200, created);

    const store = mockStore();
    await runAction(store, postCommentAction({ offerId: '1', comment: created.comment, rating: created.rating }));

    expect(store.getActions()).toEqual([
      expect.objectContaining({ type: postCommentAction.pending.type }),
      expect.objectContaining({ type: postCommentAction.fulfilled.type, payload: created }),
    ]);
  });

  it('should load favorite offers', async () => {
    const favorite = makeOffer('1', true);
    mockAPI.onGet('/favorite').reply(200, [favorite]);

    const store = mockStore();
    await runAction(store, fetchFavoritesAction());

    expect(store.getActions()).toEqual([
      expect.objectContaining({ type: fetchFavoritesAction.pending.type }),
      expect.objectContaining({ type: fetchFavoritesAction.fulfilled.type, payload: [favorite] }),
    ]);
  });

  it('should change the favorite status of an offer', async () => {
    const updated = makeOffer('1', true);
    mockAPI.onPost('/favorite/1/1').reply(200, updated);

    const store = mockStore();
    await runAction(store, changeFavoriteStatusAction({ offerId: '1', status: 1 }));

    expect(store.getActions()).toEqual([
      expect.objectContaining({ type: changeFavoriteStatusAction.pending.type }),
      expect.objectContaining({ type: changeFavoriteStatusAction.fulfilled.type, payload: updated }),
    ]);
  });
});
