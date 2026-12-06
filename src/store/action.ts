import { createAction, createAsyncThunk } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import { Offer } from '../types/offer';
import { Comment } from '../types/comment';
import { User, AuthorizationStatus } from '../types/authorization';
import { CityName } from '../constants';
import { saveToken } from '../services/token';

export const changeCity = createAction<CityName>('six-cities/changeCity');

export const fetchOffers = createAsyncThunk<Offer[], void, { extra: AxiosInstance }>(
  'data/fetchOffers',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<Offer[]>('/offers');
    return data;
  }
);

export const requireAuthorization = createAction<AuthorizationStatus>('user/requireAuthorization');

export const loadUser = createAction<User>('user/loadUser');

export type AuthData = {
  email: string;
  password: string;
};

export const checkAuthAction = createAsyncThunk<void, undefined, { extra: AxiosInstance }>(
  'user/checkAuth',
  async (_arg, { dispatch, extra: api }) => {
    try {
      const { data } = await api.get<User>('/login');
      dispatch(loadUser(data));
      dispatch(requireAuthorization(AuthorizationStatus.Auth));
    } catch {
      dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
    }
  }
);

export const loginAction = createAsyncThunk<void, AuthData, { extra: AxiosInstance }>(
  'user/login',
  async ({ email, password }, { dispatch, extra: api }) => {
    const { data } = await api.post<User>('/login', { email, password });
    saveToken(data.token);
    dispatch(loadUser(data));
    dispatch(requireAuthorization(AuthorizationStatus.Auth));
  }
);

export const fetchOfferAction = createAsyncThunk<Offer, string, { extra: AxiosInstance }>(
  'offer/fetchOffer',
  async (offerId, { extra: api }) => {
    const { data } = await api.get<Offer>(`/offers/${offerId}`);
    return data;
  }
);

export const fetchNearbyOffersAction = createAsyncThunk<Offer[], string, { extra: AxiosInstance }>(
  'offer/fetchNearbyOffers',
  async (offerId, { extra: api }) => {
    const { data } = await api.get<Offer[]>(`/offers/${offerId}/nearby`);
    return data;
  }
);

export const fetchCommentsAction = createAsyncThunk<Comment[], string, { extra: AxiosInstance }>(
  'offer/fetchComments',
  async (offerId, { extra: api }) => {
    const { data } = await api.get<Comment[]>(`/offers/${offerId}/comments`);
    return data;
  }
);

export type CommentData = {
  offerId: string;
  comment: string;
  rating: number;
};

export const postCommentAction = createAsyncThunk<Comment, CommentData, { extra: AxiosInstance }>(
  'offer/postComment',
  async ({ offerId, comment, rating }, { extra: api }) => {
    const { data } = await api.post<Comment>(`/comments/${offerId}`, { comment, rating });
    return data;
  }
);
