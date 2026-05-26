import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { bookmarksRouter } from './routes/bookmarks.js';
import { authRouter } from './routes/auth.js';
import { requireAuth } from './middleware/auth.js';

export function createApp() {
  const app = express();
  app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
  app.use(express.json());
  app.use(cookieParser());

  app.get('/health', (_req, res) => res.json({ ok: true }));
  app.use('/auth', authRouter);
  app.use('/bookmarks', requireAuth, bookmarksRouter);

  return app;
}

// 直接起動された場合のみサーバを立ち上げる(テストではimportするだけ)
const isDirectRun = import.meta.url === `file://${process.argv[1]}`;
if (isDirectRun) {
  const PORT = Number(process.env.PORT ?? 3001);
  createApp().listen(PORT, () => {
    console.log(`backend listening on http://localhost:${PORT}`);
  });
}
