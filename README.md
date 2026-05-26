# Bookmark App (Claude Code Hands-on Skeleton)

Claude Code ベストプラクティス記事のハンズオン用の最小骨格アプリです。

## スタック

- Backend: Express + TypeScript (in-memory store)
- Frontend: React + Vite + TypeScript
- Test: Vitest

## 機能(骨格時点)

- ブックマークの一覧表示 (`GET /bookmarks`)
- ブックマークの追加 (`POST /bookmarks`)

認証・タグ・検索・永続化などはハンズオンの中で追加していきます。

## セットアップ

```bash
# backend
cd backend
npm install
npm run dev      # http://localhost:3001
npm test         # 最小テスト1本

# frontend (別ターミナル)
cd frontend
npm install
npm run dev      # http://localhost:5173
```

フロントは Vite の proxy 設定で `/bookmarks` をバックエンドに転送します。

## ディレクトリ構成

```
bookmark-app/
├── backend/
│   ├── src/
│   │   ├── routes/bookmarks.ts
│   │   ├── db/store.ts
│   │   ├── types.ts
│   │   └── index.ts
│   └── tests/bookmarks.test.ts
├── frontend/
│   ├── src/
│   │   ├── api/client.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── index.html
└── README.md
```

## ハンズオン章マッピング

| 章 | ハンズオン内容 |
|---|---|
| 第1章 検証ループ | `POST /bookmarks` のバリデーション強化 + テスト整備 |
| 第2章 Plan Mode | 認証機能の追加(影響範囲調査 → 計画 → 実装) |
| 第3章 コンテキスト管理 | `/clear` してタグ機能を追加 |
| 第4章 CLAUDE.md | `/init` 生成 → 育てる → 削る |
| 第5章 プロンプト具体性 | 検索機能の追加を曖昧/具体プロンプトで対比 |
| 第6章 パーミッション | ホワイトリスト + auto mode で SQLite 移行 |
| 第7章 サブエージェント | 調査用 + セキュリティレビュー用サブエージェントを定義して使う |
