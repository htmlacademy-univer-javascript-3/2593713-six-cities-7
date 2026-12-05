import { createAction } from '@reduxjs/toolkit';
import { Offer } from '../mocks/offers';
import { CityName } from '../constants';

export const changeCity = createAction<CityName>('six-cities/changeCity');

export const loadOffers = createAction<Offer[]>('six-cities/loadOffers');
