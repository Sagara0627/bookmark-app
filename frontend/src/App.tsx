import { useEffect, useState, type FormEvent } from 'react';
import { type Bookmark, createBookmark, listBookmarks } from './api/client.js';

export function App() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listBookmarks().then(setBookmarks).catch((e) => setError(String(e)));
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const created = await createBookmark({ url, title });
      setBookmarks((prev) => [created, ...prev]);
      setUrl('');
      setTitle('');
    } catch (e) {
      setError(String(e));
    }
  }

  return (
    <main style={{ maxWidth: 640, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Bookmarks</h1>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8, marginBottom: 24 }}>
        <input
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <button type="submit">Add bookmark</button>
      </form>

      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {bookmarks.map((b) => (
          <li key={b.id} style={{ borderBottom: '1px solid #eee', padding: '8px 0' }}>
            <a href={b.url} target="_blank" rel="noreferrer">
              {b.title}
            </a>
            <div style={{ fontSize: 12, color: '#666' }}>{b.url}</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
