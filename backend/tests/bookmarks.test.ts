import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/index.js';
import { store } from '../src/db/store.js';

describe('GET /bookmarks', () => {
  beforeEach(() => {
    store._reset();
  });

  it('returns an empty array when no bookmarks exist', async () => {
    const app = createApp();
    const res = await request(app).get('/bookmarks');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});

describe('POST /bookmarks', () => {
  const app = createApp();

  beforeEach(() => {
    store._reset();
  });

  it('returns 201 with valid input', async () => {
    const res = await request(app)
      .post('/bookmarks')
      .send({ url: 'https://example.com', title: 'Example' });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ url: 'https://example.com', title: 'Example' });
  });

  it('returns 400 when url is not a string', async () => {
    const res = await request(app)
      .post('/bookmarks')
      .send({ url: 123, title: 'Example' });

    expect(res.status).toBe(400);
  });

  it('returns 400 when url does not start with http(s)', async () => {
    const res = await request(app)
      .post('/bookmarks')
      .send({ url: 'ftp://example.com', title: 'Example' });

    expect(res.status).toBe(400);
  });

  it('returns 400 when title is empty', async () => {
    const res = await request(app)
      .post('/bookmarks')
      .send({ url: 'https://example.com', title: '' });

    expect(res.status).toBe(400);
  });

  it('returns 400 when title is 201 characters', async () => {
    const res = await request(app)
      .post('/bookmarks')
      .send({ url: 'https://example.com', title: 'a'.repeat(201) });

    expect(res.status).toBe(400);
  });
});
