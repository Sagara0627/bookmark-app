import { useEffect, useState, type FormEvent } from 'react';
import { type Bookmark, createBookmark, listBookmarks } from './api/client.js';
import { me, logout, type AuthUser } from './api/auth.js';
import { LoginForm } from './LoginForm.js';

export function App() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    me().then((u) => {
      setUser(u);
      setAuthLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!user) return;
    listBookmarks()
      .then(setBookmarks)
      .catch((e: unknown) => setError(String(e)));
  }, [user]);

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

  async function handleLogout() {
    await logout();
    setUser(null);
    setBookmarks([]);
  }

  if (authLoading) {
    return <p style={{ fontFamily: 'sans-serif', margin: '2rem' }}>Loading...</p>;
  }

  if (!user) {
    return <LoginForm onSuccess={setUser} />;
  }

  return (
    <main style={{ maxWidth: 640, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Bookmarks</h1>
        <div style={{ fontSize: 14, color: '#666' }}>
          {user.email}{' '}
          <button
            type="button"
            onClick={handleLogout}
            style={{ marginLeft: 8, cursor: 'pointer' }}
          >
            Log out
          </button>
        </div>
      </div>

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
