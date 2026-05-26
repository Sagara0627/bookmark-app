import express from 'express';
import cors from 'cors';
import { bookmarksRouter } from './routes/bookmarks.js';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ ok: true }));
  app.use('/bookmarks', bookmarksRouter);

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
