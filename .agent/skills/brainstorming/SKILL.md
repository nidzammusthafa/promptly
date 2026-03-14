---
name: brainstorming
description: Mengubah ide menjadi desain dan spesifikasi yang matang melalui dialog kolaboratif alami. Gunakan skill ini SEBELUM memulai pekerjaan kreatif, pembuatan fitur, penambahan fungsionalitas, atau modifikasi perilaku.
---

# Brainstorming: Ide ke Desain

## Kapan menggunakan skill ini

- Saat memulai pembuatan fitur, komponen, atau fungsionalitas baru.
- Saat memodifikasi perilaku sistem yang kompleks.
- Ketika mengeksplorasi keinginan, persyaratan, dan desain pengguna sebelum implementasi.
- Saat pengguna memberikan ide abstrak yang perlu dikonkretkan.

## Alur Kerja

### Gambaran Umum

Bantu ubah ide menjadi desain dan spesifikasi yang terbentuk sepenuhnya melalui dialog kolaboratif yang alami.
Mulailah dengan memahami konteks proyek saat ini, lalu ajukan pertanyaan satu per satu untuk menyempurnakan ide. Setelah Anda memahami apa yang Anda bangun, sajikan desain dalam bagian-bagian kecil (200-300 kata), periksa setelah setiap bagian apakah sejauh ini terlihat benar.

### Proses

**1. Memahami Ide**

- Periksa status proyek saat ini terlebih dahulu (file, dokumen, commit terbaru).
- Ajukan pertanyaan **satu per satu** untuk menyempurnakan ide.
- Utamakan pertanyaan **pilihan ganda** jika memungkinkan, tetapi pertanyaan terbuka juga boleh.
- Hanya satu pertanyaan per pesan - jika topik perlu eksplorasi lebih lanjut, pecah menjadi beberapa pertanyaan.
- Fokus pada pemahaman: tujuan, batasan, kriteria keberhasilan.

**2. Mengeksplorasi Pendekatan**

- Usulkan **2-3 pendekatan berbeda** dengan trade-off (kompromi) masing-masing.
- Sajikan opsi secara percakapan dengan rekomendasi dan alasan Anda.
- Awali dengan opsi yang Anda rekomendasikan dan jelaskan alasannya.

**3. Menyajikan Desain**

- Setelah Anda yakin memahami apa yang Anda bangun, sajikan desainnya.
- Pecah menjadi bagian-bagian **200-300 kata**.
- Tanyakan setelah setiap bagian apakah sejauh ini terlihat benar.
- Cakupan wajib: arsitektur, komponen, alur data, penanganan kesalahan, pengujian.
- Bersiaplah untuk kembali dan mengklarifikasi jika ada sesuatu yang tidak masuk akal.

**4. Setelah Desain**

- **Dokumentasi:** Tulis desain yang divalidasi ke `docs/plans/YYYY-MM-DD-<topik>-design.md`.
- Komit dokumen desain ke git.
- **Implementasi (jika berlanjut):**
  - Tanyakan: "Siap untuk mengatur implementasi?"
  - Gunakan worktree terisolasi jika perlu.
  - Buat rencana implementasi yang mendetail.

## Instruksi

### Prinsip Utama

- **Satu pertanyaan dalam satu waktu**: Jangan membebani pengguna dengan banyak pertanyaan.
- **Pilihan ganda lebih disukai**: Lebih mudah dijawab daripada pertanyaan terbuka jika memungkinkan.
- **YAGNI (You Aren't Gonna Need It) tanpa ampun**: Hapus fitur yang tidak perlu dari desain.
- **Eksplorasi alternatif**: Selalu usulkan 2-3 pendekatan sebelum menetapkan pilihan.
- **Validasi inkremental**: Sajikan desain dalam beberapa bagian, validasi setiap bagiannya.
- **Fleksibel**: Kembali dan klarifikasi jika ada sesuatu yang tidak masuk akal.

## Sumber Daya

- Output: `docs/plans/`
- Referensi Skill Lain (Jika ada): `writing-clearly-and-concisely`, `using-git-worktrees`, `writing-plans`.
