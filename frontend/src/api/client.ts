export type Bookmark = {
  id: string;
  url: string;
  title: string;
  createdAt: string;
};

export async function listBookmarks(): Promise<Bookmark[]> {
  const res = await fetch('/bookmarks', { credentials: 'include' });
  if (!res.ok) throw new Error(`failed to list bookmarks: ${res.status}`);
  return res.json();
}

export async function createBookmark(input: {
  url: string;
  title: string;
}): Promise<Bookmark> {
  const res = await fetch('/bookmarks', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`failed to create bookmark: ${res.status}`);
  return res.json();
}
