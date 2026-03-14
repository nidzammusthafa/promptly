---
name: writing-plans
description: Use when you have a spec or requirements for a multi-step task, before touching code. Based on obra/superpowers principles.
---

# Writing Plans Skill

This skill guides the creation of high-quality, actionable implementation plans. It ensures that complex tasks are thought through thoroughly before any code is modified.

## Kapan Menggunakan Skill Ini

- Setelah sebuah desain atau persyaratan fitur disetujui.
- Sebelum memulai implementasi pada tugas yang melibatkan lebih dari 2-3 perubahan file.
- Saat menghadapi tugas yang kompleks dan membutuhkan koordinasi antar komponen.
- Saat ingin memastikan bahwa semua langkah verifikasi telah dipikirkan sebelumnya.

---

## 1. Core Principles (Prinsip Inti)

Setiap implementasi plan yang dibuat harus mengikuti prinsip-prinsip berikut:

- **Granularity:** Pecah setiap tugas menjadi langkah-langkah kecil (target: 2-5 menit per langkah).
- **Absolute Paths:** Selalu gunakan path absolut untuk file agar tidak ada ambiguitas.
- **Context-Free:** Rencana harus cukup detail sehingga engineer dengan konteks minimal bisa mengeksekusinya.
- **Code Snippets:** Sertakan potongan kode kunci, interface, atau perubahan skema yang krusial.
- **Verification First:** Setiap rencana harus memiliki strategi verifikasi (uji coba) yang jelas.

---

## 2. Workflow (Alur Kerja)

1.  **Analyze Specs:** Baca dan pahami sepenuhnya spesifikasi atau requirements.
2.  **Grep & Explore:** Gunakan tool `grep` untuk menemukan titik-titik integrasi yang relevan di codebase.
3.  **Draft Tasks:** List semua tindakan yang diperlukan secara teknis.
4.  **Refine Tasks:** Pastikan setiap tugas spesifik, memiliki path file, dan tindakan yang jelas (e.g., "Add `userId` to `User` interface in `/path/to/types.ts`").
5.  **Plan Verification:** Tentukan bagaimana setiap perubahan akan divalidasi (unit tests, manual check, console logs).
6.  **Create Artifact:** Tulis rencana ke dalam `implementation_plan.md` di direktori brain percakapan.

---

## 3. Implementation Plan Template

Gunakan struktur berikut saat menulis `implementation_plan.md`:

# [Goal Description]

## Proposed Changes

### [Component Name]

#### [MODIFY] [file basename](file:///absolute/path/to/file)

- [ ] Task detail 1
- [ ] Task detail 2

#### [NEW] [file basename](file:///absolute/path/to/file)

- [ ] Initial implementation with [specific features]

## Verification Plan

- [ ] Verification step 1
- [ ] Verification step 2
