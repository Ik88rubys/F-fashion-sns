# F. — Fashion Social Network

「今日の服から、人とつながる。」をコンセプトにした、写真中心のファッションSNSです。

## Tech stack

- React 18 + TypeScript
- Vite
- Lucide React
- Supabase client foundation (Auth / Database / Storage)

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Supabaseを接続する場合は、SupabaseプロジェクトのURLと公開可能なanon keyを.envに設定してください。

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

**Service role keyなどの秘密鍵をVITE_環境変数に設定しないでください。** VITE_で始まる値はブラウザに公開されます。

## Current status

This commit creates the initial frontend foundation and a responsive feed prototype. The feed currently uses sample content and local component state. It is not yet connected to real user accounts or persistent post data.

## Planned implementation

1. Supabase schema, Auth, Storage, and row-level security (RLS)
2. Real profile creation/editing and account privacy
3. Post creation, image upload, crop/grid editor, multi-image viewer
4. Feed queries, likes, comments, saves, follows, and search
5. Notifications and hashtag discovery
6. RADAR (location-enabled posts only)
7. QR profile sharing and scanning
8. Direct messages with server-side mutual-follow and block checks
9. Product tagging and outbound shopping links
10. PWA, accessibility, loading/error states, and deployment

## Security principles

- Private account content must be protected by database policies and server-side checks, not just hidden in the UI.
- Never expose service-role credentials in frontend code.
- Direct messages must be readable only by conversation participants.
- Validate permissions on every protected read/write operation.
- A QR code must contain only a public profile URL or opaque profile identifier, never personal data or session credentials.
