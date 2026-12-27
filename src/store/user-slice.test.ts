import { describe, expect, it } from 'vitest';
import { userSlice, requireAuthorization, loadUser } from './user-slice';
import { AuthorizationStatus } from '../types/authorization';
import { makeUser } from '../mocks/test-data';

describe('userSlice', () => {
  it('should return the initial state', () => {
    expect(userSlice.reducer(undefined, { type: 'unknown' })).toEqual({
      authorizationStatus: AuthorizationStatus.Unknown,
      user: null,
    });
  });

  it('should set the authorization status', () => {
    const state = userSlice.reducer(
      userSlice.getInitialState(),
      requireAuthorization(AuthorizationStatus.Auth)
    );
    expect(state.authorizationStatus).toBe(AuthorizationStatus.Auth);
  });

  it('should load the user', () => {
    const user = makeUser();
    const state = userSlice.reducer(userSlice.getInitialState(), loadUser(user));
    expect(state.user).toEqual(user);
  });
});
