import { Router } from 'express';
import { store } from '../db/store.js';

export const bookmarksRouter = Router();

bookmarksRouter.get('/', (_req, res) => {
  res.json(store.list());
});

bookmarksRouter.post('/', (req, res) => {
  const { url, title } = req.body ?? {};

  if (typeof url !== 'string' || !/^https?:\/\//.test(url)) {
    return res.status(400).json({ error: 'url must start with http:// or https://' });
  }
  if (typeof title !== 'string' || title.length < 1 || title.length > 200) {
    return res.status(400).json({ error: 'title must be between 1 and 200 characters' });
  }

  const bookmark = store.create({ url, title });
  res.status(201).json(bookmark);
});
