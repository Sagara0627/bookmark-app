import type { Bookmark, NewBookmark } from '../types.js';

// 簡易メモリストア。第6章のハンズオンでSQLiteに差し替える予定。
const bookmarks: Bookmark[] = [];

export const store = {
  list(): Bookmark[] {
    return [...bookmarks].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  },

  create(input: NewBookmark): Bookmark {
    const bookmark: Bookmark = {
      id: crypto.randomUUID(),
      url: input.url,
      title: input.title,
      createdAt: new Date().toISOString(),
    };
    bookmarks.push(bookmark);
    return bookmark;
  },

  // テスト用
  _reset(): void {
    bookmarks.length = 0;
  },
};
