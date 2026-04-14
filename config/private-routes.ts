export interface IPrivateRoute {
  path: string;
  shouldBeExact?: boolean;
}

export const PRIVATE_ROUTES: IPrivateRoute[] = [
  {
    path: '/profile',
  },
  {
    path: '/profile/dashboard',
  },
  {
    path: '/profile/security',
  },
  {
    path: '/profile/transactions',
  },
  {
    path: '/campaign-report',
    shouldBeExact: true,
  },
];
