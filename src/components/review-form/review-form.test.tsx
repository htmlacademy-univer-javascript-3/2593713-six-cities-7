import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it } from 'vitest';
import ReviewForm from './review-form';
import { createAppStore, mockAPI } from '../../mocks/test-store';
import { makeComment } from '../../mocks/test-data';
import { AuthorizationStatus } from '../../types/authorization';

describe('ReviewForm', () => {
  beforeEach(() => {
    mockAPI.reset();
  });

  it('should add a comment when the form is submitted', async () => {
    mockAPI.onPost('/comments/1').reply(200, makeComment());
    const store = createAppStore(AuthorizationStatus.Auth);

    render(
      <Provider store={store}>
        <ReviewForm offerId="1" />
      </Provider>
    );

    await userEvent.click(screen.getByTitle('perfect'));
    await userEvent.type(
      screen.getByPlaceholderText(/Tell how was your stay/),
      'A great and very comfortable place to stay in during our wonderful trip to the city.'
    );
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => expect(store.getState().offer.comments).toHaveLength(1));
  });
});
