import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import Header from './header';
import { createAppStore } from '../../mocks/test-store';
import { makeUser } from '../../mocks/test-data';
import { AuthorizationStatus } from '../../types/authorization';

describe('Header', () => {
  it('should show a sign in link for a guest', () => {
    render(
      <Provider store={createAppStore(AuthorizationStatus.NoAuth)}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Sign in')).toBeInTheDocument();
  });

  it('should show the user email and a sign out button for an authorized user', () => {
    render(
      <Provider store={createAppStore(AuthorizationStatus.Auth, makeUser())}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('user@example.com')).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
  });
});
