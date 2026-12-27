import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it } from 'vitest';
import LoginPage from './login-page';
import { createAppStore, mockAPI } from '../../mocks/test-store';
import { makeUser } from '../../mocks/test-data';
import { AuthorizationStatus } from '../../types/authorization';

describe('LoginPage', () => {
  beforeEach(() => {
    mockAPI.reset();
  });

  it('should render the login form', () => {
    render(
      <Provider store={createAppStore(AuthorizationStatus.NoAuth)}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
  });

  it('should authorize the user when the form is submitted', async () => {
    mockAPI.onPost('/login').reply(200, makeUser());
    const store = createAppStore(AuthorizationStatus.NoAuth);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );

    await userEvent.type(screen.getByPlaceholderText('Email'), 'user@example.com');
    await userEvent.type(screen.getByPlaceholderText('Password'), 'secret1');
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() =>
      expect(store.getState().user.authorizationStatus).toBe(AuthorizationStatus.Auth)
    );
  });

  it('should keep the submit button disabled while the password is invalid', async () => {
    render(
      <Provider store={createAppStore(AuthorizationStatus.NoAuth)}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );

    await userEvent.type(screen.getByPlaceholderText('Email'), 'user@example.com');
    await userEvent.type(screen.getByPlaceholderText('Password'), 'secret');

    expect(screen.getByRole('button', { name: 'Sign in' })).toBeDisabled();
  });
});
