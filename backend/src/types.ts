export type Bookmark = {
  id: string;
  url: string;
  title: string;
  createdAt: string;
};

export type NewBookmark = {
  url: string;
  title: string;
};

export type User = {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

export type NewUser = {
  email: string;
  password: string;
};

export type AuthUser = {
  id: string;
  email: string;
};

export type JwtClaims = {
  sub: string;
  email: string;
};
