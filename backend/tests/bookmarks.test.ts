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
