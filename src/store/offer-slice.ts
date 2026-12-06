import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import { Offer } from '../types/offer';
import { Comment } from '../types/comment';
import { changeFavoriteStatusAction } from './favorites-slice';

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

type OfferState = {
  offer: Offer | null;
  isOfferLoading: boolean;
  nearbyOffers: Offer[];
  comments: Comment[];
};

const initialState: OfferState = {
  offer: null,
  isOfferLoading: true,
  nearbyOffers: [],
  comments: [],
};

export const offerSlice = createSlice({
  name: 'offer',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOfferAction.pending, (state) => {
        state.isOfferLoading = true;
      })
      .addCase(fetchOfferAction.fulfilled, (state, action) => {
        state.offer = action.payload;
        state.isOfferLoading = false;
      })
      .addCase(fetchOfferAction.rejected, (state) => {
        state.isOfferLoading = false;
      })
      .addCase(fetchNearbyOffersAction.fulfilled, (state, action) => {
        state.nearbyOffers = action.payload;
      })
      .addCase(fetchCommentsAction.fulfilled, (state, action) => {
        state.comments = action.payload;
      })
      .addCase(postCommentAction.fulfilled, (state, action) => {
        state.comments = [action.payload, ...state.comments];
      })
      .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
        if (state.offer && state.offer.id === action.payload.id) {
          state.offer = action.payload;
        }
      });
  },
});
