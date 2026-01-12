let tokenGetter: (() => string | null) | null = null;

export const tokenStore = {
  setTokenGetter: (getter: () => string | null) => {
    tokenGetter = getter;
  },
  getToken: (): string | null => {
    return tokenGetter ? tokenGetter() : null;
  },
};
