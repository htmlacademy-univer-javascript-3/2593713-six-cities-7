import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { describe, expect, it } from 'vitest';
import App from './app';
import { citySlice } from '../../store/city-slice';
import { offerSlice } from '../../store/offer-slice';
import { userSlice } from '../../store/user-slice';
import { favoritesSlice } from '../../store/favorites-slice';
import { AuthorizationStatus } from '../../types/authorization';

const createStore = (authorizationStatus = AuthorizationStatus.NoAuth) =>
  configureStore({
    reducer: {
      city: citySlice.reducer,
      offer: offerSlice.reducer,
      user: userSlice.reducer,
      favorites: favoritesSlice.reducer,
    },
    preloadedState: {
      city: { city: 'Paris', offers: [], isOffersLoading: false },
      offer: { offer: null, isOfferLoading: true, nearbyOffers: [], comments: [] },
      user: { authorizationStatus, user: null },
      favorites: { favoriteOffers: [], isFavoritesLoading: false },
    },
  });

const renderApp = (route: string, authorizationStatus?: AuthorizationStatus) => {
  const store = createStore(authorizationStatus);
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <App />
      </MemoryRouter>
    </Provider>
  );
};

describe('App routing', () => {
  it('should render the main page on /', () => {
    renderApp('/');
    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
  });

  it('should render the login page on /login', () => {
    renderApp('/login');
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('should redirect a guest away from the private page to /login', () => {
    renderApp('/favorites', AuthorizationStatus.NoAuth);
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('should render the 404 page for an unknown route', () => {
    renderApp('/unknown-route');
    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
  });
});
