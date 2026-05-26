import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/index.js';
import { authStore } from '../src/db/authStore.js';

process.env.JWT_SECRET = 'test-secret';

const app = createApp();
const validUser = { email: 'user@example.com', password: 'password123' };

describe('POST /auth/register', () => {
  beforeEach(() => authStore._reset());

  it('returns 201 with user info and sets httpOnly cookie', async () => {
    const res = await request(app).post('/auth/register').send(validUser);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ id: expect.any(String), email: validUser.email });
    expect(res.headers['set-cookie']).toBeDefined();
    expect(res.headers['set-cookie'][0]).toContain('HttpOnly');
  });

  it('returns 400 for invalid email', async () => {
    const res = await request(app)
      .post('/auth/register')
      .send({ email: 'not-an-email', password: 'password123' });
    expect(res.status).toBe(400);
  });

  it('returns 400 for password shorter than 8 characters', async () => {
    const res = await request(app)
      .post('/auth/register')
      .send({ email: 'user@example.com', password: 'short' });
    expect(res.status).toBe(400);
  });

  it('returns 409 when email is already registered', async () => {
    await request(app).post('/auth/register').send(validUser);
    const res = await request(app).post('/auth/register').send(validUser);
    expect(res.status).toBe(409);
  });
});

describe('POST /auth/login', () => {
  beforeEach(async () => {
    authStore._reset();
    await request(app).post('/auth/register').send(validUser);
  });

  it('returns 200 with user info and sets cookie', async () => {
    const res = await request(app).post('/auth/login').send(validUser);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id: expect.any(String), email: validUser.email });
    expect(res.headers['set-cookie']).toBeDefined();
  });

  it('returns 401 for wrong password', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ email: validUser.email, password: 'wrongpassword' });
    expect(res.status).toBe(401);
  });

  it('returns 401 for unknown email', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'nobody@example.com', password: 'password123' });
    expect(res.status).toBe(401);
  });
});

describe('GET /auth/me', () => {
  beforeEach(() => authStore._reset());

  it('returns user info with valid cookie', async () => {
    const regRes = await request(app).post('/auth/register').send(validUser);
    const cookie = (regRes.headers['set-cookie'] as unknown as string[])[0];

    const res = await request(app).get('/auth/me').set('Cookie', cookie);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ email: validUser.email });
  });

  it('returns 401 without cookie', async () => {
    const res = await request(app).get('/auth/me');
    expect(res.status).toBe(401);
  });
});

describe('POST /auth/logout', () => {
  it('clears the cookie', async () => {
    authStore._reset();
    await request(app).post('/auth/register').send(validUser);

    const res = await request(app).post('/auth/logout');
    expect(res.status).toBe(200);
    const setCookie = (res.headers['set-cookie'] as unknown as string[] | undefined) ?? [];
    expect(setCookie.some((c) => c.startsWith('token=;') || c.includes('Expires=Thu, 01 Jan 1970'))).toBe(true);
  });
});

describe('GET /bookmarks (auth integration)', () => {
  beforeEach(() => authStore._reset());

  it('returns 401 without cookie', async () => {
    const res = await request(app).get('/bookmarks');
    expect(res.status).toBe(401);
  });

  it('returns 200 with valid cookie', async () => {
    const regRes = await request(app).post('/auth/register').send(validUser);
    const cookie = (regRes.headers['set-cookie'] as unknown as string[])[0];

    const res = await request(app).get('/bookmarks').set('Cookie', cookie);
    expect(res.status).toBe(200);
  });
});
