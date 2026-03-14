---
name: project-planning
description: Mengelola eksekusi tugas berdasarkan rencana proyek yang tersimpan di `docs/plans`. Gunakan skill ini setiap kali diminta untuk mengimplementasikan fitur, memulai fase baru, atau memperbarui status pengerjaan sesuai roadmap.
---

# Project Planning & Execution

Skill ini memastikan bahwa setiap langkah pengembangan selalu selaras dengan roadmap project yang telah didefinisikan. Agent harus membaca rencana, mengeksekusi, dan memperbarui status secara otomatis.

## Kapan menggunakan skill ini

- Saat diminta mengerjakan fitur baru (e.g., "Implementasikan Phase 3").
- Saat akan memulai tugas yang kompleks.
- Saat diminta menyinkronkan pekerjaan dengan dokumen rencana.

## Alur Kerja (Workflow)

1.  **READ (Membaca Rencana)**
    - Baca file roadmap terbaru di `docs/plans/` (biasanya berformat `YYYY-MM-DD-development-roadmap.md`).
    - Identifikasi Phase atau Task yang diminta pengguna.
    - Pastikan Phase sebelumnya sudah ditandai `[x]`. Jika belum, konfirmasi ke pengguna atau verifikasi statusnya.

2.  **PLAN (Menyiapkan Task)**
    - Jika file `task.md` belum ada di artifacts, buat baru berdasarkan breakdown dari Roadmap.
    - Jika sudah ada, update status `task.md` (tandai `[/]` untuk item yang akan dikerjakan).
    - Pastikan sub-task teknis sudah cukup detail (Frontend, Backend, Database).

3.  **EXECUTE (Eksekusi)**
    - Lakukan pekerjaan coding (Write code, Fix bugs).
    - Gunakan `task_boundary` tool untuk melaporkan progress per sub-task.

4.  **UPDATE (Pembaruan Status)**
    - Setelah tugas selesai & terverifikasi (bebas error):
    - Update `task.md`: Tandai item dengan `[x]`.
    - Update Roadmap Dokumen: Edit file di `docs/plans/` untuk menandai fitur utama sebagai selesai `[x]`.
    - (Opsional) Update `features-documentation.md` jika ada perubahan detail teknis/cara penggunaan.

## Instruksi Kunci

- **Single Source of Truth:** Jangan mengarang rencana sendiri. Selalu acuh pada dokumen di `docs/plans`.
- **Konsistensi:** Nama fitur di kode, UI, dan dokumen harus konsisten.
- **Verifikasi Sebelum Centang:** Jangan menandai `[x]` jika fitur belum ditest atau masih error.
- **Auto-Maintenance:** Jika roadmap lama sudah usang, tawarkan untuk membuat roadmap baru dengan tanggal hari ini.

## Contoh Penggunaan

**Input User:**

> Implementasikan Phase 3 Messaging.

**Tindakan Agent:**

1.  `view_file docs/plans/2026-01-24-development-roadmap.md`.
2.  Cek apakah Phase 2 sudah `[x]`.
3.  Update `task.md`: Set Phase 3 items ke `[/]`.
4.  Mulai coding (Schema -> Service -> Controller -> UI).
5.  Selesai -> Update `task.md` `[x]` -> Update `docs/plans/...roadmap.md` `[x]`.
