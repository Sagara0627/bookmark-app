import { Router } from 'express';
import { store } from '../db/store.js';

export const bookmarksRouter = Router();

bookmarksRouter.get('/', (_req, res) => {
  res.json(store.list());
});

bookmarksRouter.post('/', (req, res) => {
  const { url, title } = req.body ?? {};

  // 第1章ハンズオンで「より堅牢なバリデーション」を追加する余地を残す
  if (typeof url !== 'string' || typeof title !== 'string') {
    return res.status(400).json({ error: 'url and title are required' });
  }

  const bookmark = store.create({ url, title });
  res.status(201).json(bookmark);
});
