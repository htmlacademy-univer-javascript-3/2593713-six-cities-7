import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it } from 'vitest';
import FavoritesPage from './favorites-page';
import { createAppStore, mockAPI } from '../../mocks/test-store';
import { makeOffer } from '../../mocks/test-data';
import { AuthorizationStatus } from '../../types/authorization';

describe('FavoritesPage', () => {
  beforeEach(() => {
    mockAPI.reset();
  });

  it('should show the empty state when there are no favorites', () => {
    mockAPI.onGet('/favorite').reply(200, []);
    const store = createAppStore(AuthorizationStatus.Auth);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <FavoritesPage />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Nothing yet saved.')).toBeInTheDocument();
  });

  it('should show the saved listings when there are favorites', () => {
    mockAPI.onGet('/favorite').reply(200, [makeOffer('1', true)]);
    const store = createAppStore(AuthorizationStatus.Auth, null, [], [makeOffer('1', true)]);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <FavoritesPage />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Saved listing')).toBeInTheDocument();
    expect(screen.getByText('Beautiful & luxurious apartment')).toBeInTheDocument();
  });
});
