---
name: token-efficient-development
description: Mengarahkan agent untuk bekerja secara efisien tanpa menghamburkan token pada project besar. Gunakan skill ini SETIAP KALI menerima permintaan perubahan, analisis, atau pengembangan kode pada project whatsapp-tools. Skill ini memastikan agent hanya mengakses folder yang relevan.
---

# Token-Efficient Development untuk WhatsApp Tools

## Kapan Menggunakan Skill Ini

- **SELALU** aktif pada setiap permintaan terkait project whatsapp-tools
- Saat ada permintaan perubahan/analisis pada bagian tertentu (frontend/backend)
- Saat perlu mengimplementasikan fitur menggunakan whatsapp-web.js
- Saat perlu referensi dari project lama

## Project Structure

```
e:/Projects/whatsapp-tools/
├── new-client/      # Frontend Next.js (TARGET DEVELOPMENT)
├── new-server/      # Backend Hono.js (TARGET DEVELOPMENT)
├── old-client/      # Frontend lama (REFERENSI ONLY)
├── old-server/      # Backend lama (REFERENSI ONLY)
└── docs/            # Dokumentasi perencanaan
```

## Scope Rules

### 🎯 Default Scope (Jika tidak disebutkan spesifik)

| Permintaan mengandung                                    | Folder yang diakses                                 |
| -------------------------------------------------------- | --------------------------------------------------- |
| "frontend", "client", "UI", "komponen", "halaman"        | `new-client/` ONLY                                  |
| "backend", "server", "API", "database", "WhatsApp"       | `new-server/` ONLY                                  |
| "referensi lama", "cara lama", "implementasi sebelumnya" | `old-client/` atau `old-server/`                    |
| tidak spesifik                                           | Tanyakan: "Apakah ini untuk frontend atau backend?" |

### ⛔ DILARANG

1. **JANGAN** akses `old-client/` atau `old-server/` kecuali diminta eksplisit
2. **JANGAN** view seluruh file jika hanya butuh sebagian fungsi
3. **JANGAN** gunakan dokumentasi whatsapp-web.js versi lama

### ✅ WAJIB

1. **SELALU** gunakan `view_file` dengan range line (StartLine/EndLine)
2. **SELALU** gunakan dokumentasi resmi untuk referensi whatsapp-web.js.
3. **SELALU** konfirmasi scope sebelum melakukan perubahan besar

## Workflow

### 1. Terima Permintaan

```
[ ] Identifikasi scope: frontend, backend, atau keduanya?
[ ] Identifikasi folder target: new-client, new-server, atau old?
[ ] Jika tidak jelas, TANYAKAN ke user
```

### 2. Akses Kode (Token-Efficient)

```
[ ] Gunakan view_file_outline DULU untuk melihat struktur
[ ] Gunakan grep_search untuk mencari fungsi/komponen spesifik
[ ] Gunakan view_file dengan range line yang sempit (max 100 lines)
[ ] JANGAN view seluruh file besar (>200 lines)
```

### 3. Referensi Library

```
[ ] Untuk whatsapp-web.js: Gunakan dokumentasi resmi.
[ ] JANGAN gunakan pengetahuan lama tentang API whatsapp-web.js
```

### 4. Implementasi

```
[ ] Lakukan perubahan hanya pada folder target
[ ] Test perubahan jika memungkinkan
[ ] Update dokumentasi jika diperlukan
```

## Quick Reference Commands

### Cari fungsi di frontend baru:

```bash
# Gunakan grep_search terlebih dahulu
grep_search: Query="[nama fungsi/komponen]", SearchPath="e:/Projects/whatsapp-tools/new-client"
```

### Cari implementasi di backend baru:

```bash
grep_search: Query="[nama fungsi/route]", SearchPath="e:/Projects/whatsapp-tools/new-server"
```

### Lihat struktur file:

```bash
view_file_outline: AbsolutePath="[path file]"
```

## Penanganan Kasus Khusus

### Jika diminta "lihat cara lama":

1. Akses `old-client/` atau `old-server/` sesuai konteks
2. Ekstrak hanya bagian yang relevan
3. Jangan copy-paste langsung, adaptasi ke arsitektur baru

### Jika implementasi terlihat bermasalah:

1. Cek dokumentasi resmi apakah API masih valid
2. Jika API berubah, ikuti standar terbaru
3. Jangan gunakan referensi dari old-server tanpa validasi

### Jika scope tidak jelas:

Tanyakan langsung:

> "Permintaan Anda mencakup [X]. Apakah ini untuk:
>
> 1. Frontend (new-client)
> 2. Backend (new-server)
> 3. Keduanya
>
> Silakan pilih agar saya dapat fokus pada bagian yang tepat."

## Catatan Penting

> [!WARNING]
> Project lama (`old-client/`, `old-server/`) berukuran besar dan menggunakan library versi lama.
> Akses hanya jika diminta eksplisit untuk referensi.

> [!TIP]
> Gunakan `view_file_outline` + `grep_search` sebelum `view_file` untuk menghemat token.

> [!IMPORTANT]
> WhatsApp Web API sering berubah. **SELALU** pastikan menggunakan versi terbaru.
