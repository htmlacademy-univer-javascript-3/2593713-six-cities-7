import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it } from 'vitest';
import PlaceCard from './place-card';
import { createAppStore, mockAPI } from '../../mocks/test-store';
import { makeOffer } from '../../mocks/test-data';
import { AuthorizationStatus } from '../../types/authorization';

describe('PlaceCard', () => {
  beforeEach(() => {
    mockAPI.reset();
  });

  it('should render the offer information', () => {
    const store = createAppStore();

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

  it('should add the offer to favorites when the bookmark is clicked by an authorized user', async () => {
    mockAPI.onPost('/favorite/1/1').reply(200, makeOffer('1', true));
    const store = createAppStore(AuthorizationStatus.Auth, null, [makeOffer('1', false)]);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <PlaceCard offer={makeOffer('1', false)} />
        </MemoryRouter>
      </Provider>
    );

    await userEvent.click(screen.getByRole('button', { name: 'To bookmarks' }));

    await waitFor(() => expect(store.getState().city.offers[0].isFavorite).toBe(true));
  });

  it('should not change favorites when the bookmark is clicked by a guest', async () => {
    const store = createAppStore(AuthorizationStatus.NoAuth, null, [makeOffer('1', false)]);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <PlaceCard offer={makeOffer('1', false)} />
        </MemoryRouter>
      </Provider>
    );

    await userEvent.click(screen.getByRole('button', { name: 'To bookmarks' }));

    expect(store.getState().city.offers[0].isFavorite).toBe(false);
  });
});
