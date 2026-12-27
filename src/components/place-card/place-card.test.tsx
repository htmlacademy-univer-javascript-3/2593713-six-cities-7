import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { describe, expect, it } from 'vitest';
import PlaceCard from './place-card';
import { citySlice } from '../../store/city-slice';
import { offerSlice } from '../../store/offer-slice';
import { userSlice } from '../../store/user-slice';
import { favoritesSlice } from '../../store/favorites-slice';
import { makeOffer } from '../../mocks/test-data';

const createStore = () =>
  configureStore({
    reducer: {
      city: citySlice.reducer,
      offer: offerSlice.reducer,
      user: userSlice.reducer,
      favorites: favoritesSlice.reducer,
    },
  });

describe('PlaceCard', () => {
  it('should render the offer information', () => {
    const store = createStore();

    render(
      <Provider store={store}>
        <MemoryRouter>
          <PlaceCard offer={makeOffer('1')} />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Beautiful & luxurious apartment')).toBeInTheDocument();
    expect(screen.getByText('Apartment')).toBeInTheDocument();
    expect(screen.getByText('€120')).toBeInTheDocument();
  });
});
