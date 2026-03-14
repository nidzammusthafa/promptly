# Catatan Developer: Deploy Next.js ke Cloudflare Workers (Windows)

> Panduan praktis berdasarkan pengalaman nyata. Baca ini sebelum Anda mulai — dan hemat beberapa jam frustrasi.

---

## Kenapa ini berbeda dari deploy biasa?

Next.js di Cloudflare Workers **tidak sama** dengan deploy ke Vercel atau VPS biasa. Anda butuh adapter bernama **OpenNext** (`@opennextjs/cloudflare`) yang mengubah hasil build Next.js menjadi format yang bisa berjalan di Cloudflare Workers Runtime (workerd).

Di atas kertas sederhana. Pada praktiknya — terutama di Windows — ada beberapa batu sandungan yang tidak terdokumentasi dengan baik.

---

## Setup Awal yang Benar

### 1. Buat proyek baru (cara resmi)

```bash
npm create cloudflare@latest -- my-app --framework=next
```

Atau tambahkan ke proyek yang sudah ada:

```bash
npm install @opennextjs/cloudflare wrangler --save-dev
```

### 2. Konfigurasi wrangler.jsonc yang minimal

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "nama-worker-anda",
  "main": ".open-next/worker.js",
  "compatibility_date": "2025-05-05",  // minimal tanggal ini
  "compatibility_flags": ["nodejs_compat"]  // wajib ada
}
```

> [!IMPORTANT]
> `compatibility_date` minimum **2025-05-05** dan flag `nodejs_compat` adalah **wajib**. Tanpa ini, banyak API Node.js tidak akan berfungsi di Worker.

### 3. Konfigurasi next.config.ts

```typescript
import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev(); // hanya aktif saat `next dev`

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
```

---

## Jebakan-Jebakan yang Sering Terjadi (dan Cara Mengatasinya)

### ❌ Jebakan #1: Error `resvg.wasm?module` saat deploy

**Pesan error:**
```
[ERROR] A file or directory could not be found.
Missing: ...\.wrangler\tmp\deploy-xxx\77d9fa...-resvg.wasm?module
```

**Kenapa terjadi:**  
Next.js (via `@vercel/og`) mengimpor file WebAssembly dengan syntax `import wasm from "./resvg.wasm?module"`. Di Linux, tanda tanya `?` adalah karakter query string yang valid. Di Windows, tanda tanya **tidak diizinkan** sebagai nama file — sehingga Wrangler gagal mencari file tersebut.

**Solusinya:**  
Buat file [fix-windows.js](file:///e:/Projects/cloudflare-nextjs/fix-windows.js) di root proyek:

```javascript
const fs = require('fs');
const path = require('path');

function walk(dir) {
  for (let f of fs.readdirSync(dir)) {
    let p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.mjs') || p.endsWith('.js')) {
      let c = fs.readFileSync(p, 'utf8');
      if (c.includes('.wasm?module')) {
        fs.writeFileSync(p, c.replace(/\.wasm\?module/g, '.wasm'), 'utf8');
      }
    }
  }
}

walk('.open-next');
```

Lalu update [package.json](file:///e:/Projects/cloudflare-nextjs/package.json) untuk menjalankan script ini setelah build:

```jsonc
"deploy": "opennextjs-cloudflare build && node fix-windows.js && opennextjs-cloudflare deploy",
"preview": "opennextjs-cloudflare build && node fix-windows.js && opennextjs-cloudflare preview",
```

> [!NOTE]
> Script ini hanya memodifikasi file hasil build di folder `.open-next` — aman dan tidak menyentuh source code Anda.

---

### ❌ Jebakan #2: `Internal Server Error` / `ChunkLoadError: Failed to load chunk`

**Pesan error (di log Wrangler):**
```
⨯ Error: Failed to load chunk server/chunks/ssr/<chunk_name>.js
at loadChunkPath (...)
at .open-next/server-functions/default/.next/server/app/page.js
```

**Kenapa terjadi:**  
Next.js 15+ menggunakan **Turbopack** sebagai default bundler (lebih cepat dari Webpack). Namun pada saat artikel ini ditulis, Turbopack belum sepenuhnya kompatibel dengan cara OpenNext Cloudflare mem-bundle output Next.js. Hasilnya: chunk yang dihasilkan tidak bisa dimuat oleh worker saat runtime.

**Solusinya:**  
Nonaktifkan Turbopack, paksa menggunakan Webpack di [package.json](file:///e:/Projects/cloudflare-nextjs/package.json):

```jsonc
"build": "next build --webpack"
```

> [!WARNING]
> Jangan gunakan `turbo: {}` atau `--turbo` flag saat deploy ke Cloudflare. Gunakan selalu `--webpack` sampai ada pengumuman kompatibilitas resmi.

---

### ❌ Jebakan #3: Aplikasi diblokir Cloudflare Access

**Gejala:** URL `.workers.dev` memunculkan halaman login Cloudflare, bukan aplikasi Anda.

**Kenapa terjadi:**  
Jika akun Cloudflare Anda mengaktifkan **Zero Trust / Cloudflare Access** untuk subdomain `*.workers.dev`, semua worker baru secara otomatis ikut dilindungi.

**Solusinya:**  
- Buka [Cloudflare Zero Trust Dashboard](https://one.dash.cloudflare.com/) → **Access** → **Applications**
- Hapus atau edit policy yang melindungi domain worker Anda
- **Atau:** tambahkan Custom Domain ke worker (tidak kena proteksi ini)

---

### ❌ Jebakan #4: Build gagal dengan [.next\required-server-files.json](file:///e:/Projects/cloudflare-nextjs/.next/required-server-files.json) tidak ditemukan

**Pesan error:**
```
ENOENT: no such file or directory, open '...\.next\required-server-files.json'
```

**Kenapa terjadi:**  
Anda menjalankan `opennextjs-cloudflare build` tanpa menjalankan `next build` terlebih dahulu. OpenNext membutuhkan output dari Next.js build yang sudah tersedia di folder `.next`.

**Solusinya:**  
Selalu pastikan ada `next build` sebelum `opennextjs-cloudflare build`.  
Cara paling mudah — cukup gunakan perintah standar yang sudah ada:

```bash
npm run deploy
# ini akan: next build → opennextjs build → fix-windows → wrangler deploy
```

---

## Workflow Pengembangan Sehari-hari

```
│ Development lokal   →  npm run dev          (Next.js biasa, hot reload)
│ Test Cloudflare env →  npm run preview      (simulasi worker lokal)
│ Deploy ke produksi  →  npm run deploy       (build + fix + upload)
```

> [!TIP]
> Gunakan `npm run preview` sebelum deploy untuk mendeteksi error runtime lebih awal. Ini menjalankan worker Anda secara lokal menggunakan Miniflare (Cloudflare Workers emulator).

---

## Fitur Next.js yang Tidak Didukung di Cloudflare Workers

| Fitur | Status | Alternatif |
|---|---|---|
| `next/image` optimization | Butuh konfigurasi tambahan binding `IMAGES` | Gunakan Cloudflare Images |
| Edge Runtime | Didukung penuh | — |
| Node.js Runtime | Didukung (dengan `nodejs_compat`) | — |
| Server Actions | Didukung | — |
| Middleware | Didukung | — |
| ISR / On-demand revalidation | Butuh konfigurasi KV atau R2 | Lihat docs caching OpenNext |
| WebSockets | Tidak didukung | Gunakan Durable Objects |

---

## Ringkasan Checklist

Sebelum deploy, pastikan:

- [ ] `compatibility_date` minimal `2025-05-05` di [wrangler.jsonc](file:///e:/Projects/cloudflare-nextjs/wrangler.jsonc)
- [ ] Flag `nodejs_compat` ada di `compatibility_flags`
- [ ] Script `build` menggunakan `--webpack` (bukan Turbopack)
- [ ] [fix-windows.js](file:///e:/Projects/cloudflare-nextjs/fix-windows.js) ada di root dan dipanggil di skrip deploy
- [ ] Cloudflare Access tidak memblokir subdomain `workers.dev` Anda
- [ ] `initOpenNextCloudflareForDev()` ada di [next.config.ts](file:///e:/Projects/cloudflare-nextjs/next.config.ts)

---

*Panduan ini dibuat berdasarkan pengalaman deployment langsung. Versi library dapat berubah — selalu cek [dokumentasi resmi OpenNext Cloudflare](https://opennext.js.org/cloudflare) untuk update terbaru.*
