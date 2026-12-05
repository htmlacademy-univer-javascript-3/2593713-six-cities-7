import { createAction, createAsyncThunk } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import { Offer } from '../types/offer';
import { CityName } from '../constants';

export const changeCity = createAction<CityName>('six-cities/changeCity');

export const fetchOffers = createAsyncThunk<Offer[], void, { extra: AxiosInstance }>(
  'data/fetchOffers',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<Offer[]>('/offers');
    return data;
  }
);
