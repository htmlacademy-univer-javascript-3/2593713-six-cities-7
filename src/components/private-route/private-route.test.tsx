import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import PrivateRoute from './private-route';
import { createAppStore } from '../../mocks/test-store';
import { AuthorizationStatus } from '../../types/authorization';

const renderPrivateRoute = (authorizationStatus: AuthorizationStatus) =>
  render(
    <Provider store={createAppStore(authorizationStatus)}>
      <MemoryRouter initialEntries={['/favorites']}>
        <Routes>
          <Route
            path="/favorites"
            element={
              <PrivateRoute>
                <h1>Private content</h1>
              </PrivateRoute>
            }
          />
          <Route
            path="/login"
            element={<h1>Sign in</h1>}
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );

describe('PrivateRoute', () => {
  it('should render its children when the user is authorized', () => {
    renderPrivateRoute(AuthorizationStatus.Auth);
    expect(screen.getByText('Private content')).toBeInTheDocument();
  });

  it('should redirect to the login page when the user is not authorized', () => {
    renderPrivateRoute(AuthorizationStatus.NoAuth);
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('should show a spinner while the authorization status is unknown', () => {
    renderPrivateRoute(AuthorizationStatus.Unknown);
    expect(screen.getByText('Loading')).toBeInTheDocument();
  });
});
