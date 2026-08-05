# PRIVVAULT

Landing page live streaming dengan auto-redirect ke direct link iklan.

## Stack

- **Framework:** Next.js 16.3.0 (App Router, Turbopack)
- **Runtime:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + custom CSS animations
- **Icons:** lucide-react

## Struktur

```
app/
  page.tsx       — halaman utama (LiveCard, CommentFeed, FloatingReactions)
  layout.tsx     — metadata OG/Twitter + font
  globals.css    — custom animations & class utilities
  sitemap.ts     — sitemap.xml otomatis via Next.js Metadata API
  favicon.ico
public/
  og.jpg         — OG image untuk preview saat URL dishare
  heavy-rain.webm — video background
next.config.ts   — allowedDevOrigins dinamis dari REPLIT_DEV_DOMAIN
```

## Flow halaman

1. User buka halaman → animasi fake loading (progress bar + spinner)
2. Status steps berubah tiap ~700ms
3. **Otomatis redirect ke AD_URL setelah 3.4 detik**
4. Tombol & logo nav juga mengarah ke AD_URL (manual click)

## AD_URL (direct link)

```
https://www.effectivecpmnetwork.com/vtbkhxvj?key=ff14b5fa0bc30a4aad4f8edbc5042307
```

Untuk ganti, edit baris pertama `app/page.tsx`:
```ts
const AD_URL = "...url baru...";
```

## OG / Social Preview

- **Image:** `public/og.jpg`
- **Title & Description:** `💋 LIVE ON A PRIVATE SITE 🔥 FREE AND FUN 👀 JOIN NOW`
- Meta tag OG + Twitter Card sudah aktif di `app/layout.tsx`
- Sitemap tersedia di `/sitemap.xml`

> ⚠️ OG image hanya bisa dibaca crawler (FB, WA, Telegram) dari domain **deployed** (bukan dev preview).

## Menjalankan

```bash
npm install
npm run dev   # port 5000
```

## Deploy

Klik **Publish** di Replit untuk mendapatkan domain publik permanen.

## User Preferences

- Style: elegan, minimalis, tidak generik
- Aksen warna: champagne/emas muted (`#cbb989`) — konsisten antara kartu dan chat
- Chat: flat list tanpa bubble/avatar, username berwarna (palet muted), badge monochrome
- Kartu: panel gelap semi-transparan (`rgba(6,11,18,.6)`), sinkron dengan chat panel
