# Tech Stack Pilihan & Aturan Implementasi

Saat membuat kode atau komponen UI untuk merek ini, Anda **HARUS** mematuhi pilihan teknologi berikut dengan ketat.

## Stack Inti

- **Framework:** React (Disukai TypeScript)
- **Styling Engine:** Tailwind CSS (Wajib. Jangan gunakan CSS biasa atau styled-components kecuali diminta secara eksplisit.)
- **Component Library:** shadcn/ui (Gunakan primitif ini sebagai dasar untuk semua komponen baru.)
- **Icons:** Lucide React

## Panduan Implementasi

### 1. Penggunaan Tailwind

- Gunakan kelas utilitas langsung di JSX.
- Manfaatkan token warna yang didefinisikan dalam `design-tokens.json` (contoh, gunakan `bg-primary text-primary-foreground` alih-alih nilai hex yang di-hardcode).
- **Mode Gelap:** Dukung mode gelap menggunakan modifier varian `dark:` dari Tailwind.

### 2. Pola Komponen

- **Tombol (Buttons):** Aksi utama harus menggunakan warna Primary solid. Aksi sekunder harus menggunakan varian 'Ghost' atau 'Outline' dari shadcn/ui.
- **Formulir:** Label harus selalu ditempatkan _di atas_ kolom input. Gunakan spasi standar Tailwind (contoh, `gap-4` antar item formulir).
- **Tata Letak (Layout):** Gunakan Flexbox dan CSS Grid melalui utilitas Tailwind untuk semua struktur tata letak.

### 3. Pola Terlarang

- JANGAN gunakan jQuery.
- JANGAN gunakan kelas Bootstrap.
- JANGAN buat file CSS baru; simpan gaya di dalam file komponen melalui Tailwind.
