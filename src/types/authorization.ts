export enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknown = 'UNKNOWN',
}

export type User = {
  email: string;
  token: string;
  name: string;
  avatarUrl: string;
  isPro: boolean;
};
