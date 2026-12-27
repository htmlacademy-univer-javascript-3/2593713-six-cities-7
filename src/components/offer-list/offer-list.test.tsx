import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import OfferList from './offer-list';
import { createAppStore } from '../../mocks/test-store';
import { makeOffer } from '../../mocks/test-data';

describe('OfferList', () => {
  it('should render a card for every offer', () => {
    const store = createAppStore();

    render(
      <Provider store={store}>
        <MemoryRouter>
          <OfferList offers={[makeOffer('1'), makeOffer('2')]} />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getAllByText('Apartment')).toHaveLength(2);
  });
});
