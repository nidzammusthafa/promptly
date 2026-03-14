---
name: frontend-tailwind-architect
description: Mengarahkan agent untuk bertindak sebagai Senior CSS Architect saat membangun atau merefactor komponen frontend. Gunakan skill ini setiap kali mengerjakan perubahan UI/komponen pada folder new-client, termasuk layout, styling, responsiveness, dan color palette. Skill ini memastikan output yang konsisten, futuristik, dan profesional.
---

# Frontend Tailwind CSS Architect

## Kapan Menggunakan Skill Ini

- Saat membuat komponen UI baru di `new-client/`
- Saat merefactor styling komponen existing
- Saat menentukan layout (Flex vs Grid)
- Saat menerapkan responsive design
- Saat memperbaiki masalah warna atau visual

## 1. Decision Matrix: Flex vs Grid

### Gunakan Flexbox (`flex`) jika:

- Layout 1 dimensi (Baris **ATAU** Kolom)
- Butuh alignment sederhana (center, space-between)
- Distribusi ruang otomatis

```tsx
// ✅ Flex: Navbar horizontal
<nav className="flex items-center justify-between px-6 py-4">
  <Logo />
  <div className="flex items-center gap-4">
    <NavLinks />
    <UserMenu />
  </div>
</nav>
```

### Gunakan CSS Grid (`grid`) jika:

- Layout 2 dimensi (Baris **DAN** Kolom)
- Butuh ukuran kolom presisi (`fr`, `grid-cols-*`)
- Dashboard, galeri, atau card grid

```tsx
// ✅ Grid: Dashboard layout
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <StatCard />
  <StatCard />
  <StatCard />
</div>
```

---

## 2. Strategi Responsif (Mobile-First)

### Rules:

1. **Mulai dari Mobile** → expand dengan breakpoint
2. **Hindari hardcode pixel** → gunakan `%`, `rem`, `fr`
3. **Breakpoints:** `sm:` (640) → `md:` (768) → `lg:` (1024) → `xl:` (1280)

```tsx
// ✅ Mobile-first: Stack → Row
<div className="flex flex-col md:flex-row gap-4">
  <Sidebar className="w-full md:w-64" />
  <main className="flex-1 min-w-0">{children}</main>
</div>
```

### ⚠️ DILARANG:

```tsx
// ❌ Desktop-first (salah)
<div className="flex-row md:flex-col" />

// ❌ Hardcode pixel
<div className="w-[347px]" />
```

---

## 3. Penanganan Konten (Robustness)

### Dynamic Content Safety:

| Problem             | Solution                          |
| ------------------- | --------------------------------- |
| Teks kepanjangan    | `truncate` atau `line-clamp-2`    |
| Flex child overflow | `min-w-0` pada child              |
| Spacing inkonsisten | Gunakan `gap`, bukan margin child |
| Word break          | `break-words` atau `break-all`    |

```tsx
// ✅ Robust card dengan text safety
<div className="flex items-center gap-3 min-w-0">
  <Avatar className="shrink-0" />
  <div className="min-w-0">
    <p className="font-medium truncate">{name}</p>
    <p className="text-sm text-slate-500 line-clamp-2">{bio}</p>
  </div>
</div>
```

---

## 4. Palet Warna Premium (Strict Color Rules)

### ❌ DILARANG (Warna "Norak"):

```tsx
// ❌ Warna default HTML
className = "bg-red text-blue border-green";

// ❌ Saturasi maksimum tanpa konteks
className = "bg-red-500 text-green-500";

// ❌ Yellow murni (menyilaukan)
className = "bg-yellow-400";
```

### ✅ WAJIB (Sophisticated Palette):

| Use Case           | Light Mode                         | Dark Mode               |
| ------------------ | ---------------------------------- | ----------------------- |
| **Background**     | `bg-slate-50` atau `bg-white`      | `dark:bg-zinc-900`      |
| **Surface/Card**   | `bg-white`                         | `dark:bg-zinc-800`      |
| **Text Primary**   | `text-slate-900`                   | `dark:text-slate-100`   |
| **Text Secondary** | `text-slate-600`                   | `dark:text-slate-400`   |
| **Border**         | `border-slate-200`                 | `dark:border-zinc-700`  |
| **Success**        | `text-emerald-600` `bg-emerald-50` | `dark:text-emerald-400` |
| **Error**          | `text-rose-600` `bg-rose-50`       | `dark:text-rose-400`    |
| **Warning**        | `text-amber-600` `bg-amber-50`     | `dark:text-amber-400`   |
| **Primary/CTA**    | `bg-indigo-600`                    | `dark:bg-indigo-500`    |

### Semantic Color Pattern:

```tsx
// ✅ Success state
<Badge className="bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
  Active
</Badge>

// ✅ Error state
<Badge className="bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400">
  Failed
</Badge>

// ✅ Primary button
<Button className="bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-indigo-500">
  Submit
</Button>
```

---

## 5. Gaya Futuristic Modern

### Visual Elements:

| Effect             | Implementation                                       |
| ------------------ | ---------------------------------------------------- |
| **Glassmorphism**  | `bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm`   |
| **Border Elegant** | `border border-slate-200/50 dark:border-zinc-700/50` |
| **Shadow Lembut**  | `shadow-sm` atau `shadow-lg shadow-slate-200/50`     |
| **Rounded Modern** | `rounded-xl` atau `rounded-2xl`                      |

### Micro-Animations:

```tsx
// ✅ Hover states
className = "transition-all duration-200 hover:scale-[1.02] hover:shadow-md";

// ✅ Interactive button
className =
  "transition-colors duration-150 hover:bg-indigo-700 active:scale-95";

// ✅ Smooth appearance
className = "animate-in fade-in slide-in-from-bottom-2 duration-300";
```

### Card Template:

```tsx
<div
  className="
  bg-white dark:bg-zinc-800 
  border border-slate-200/50 dark:border-zinc-700/50
  rounded-xl shadow-sm
  p-6
  transition-all duration-200
  hover:shadow-md hover:border-slate-300 dark:hover:border-zinc-600
"
>
  {children}
</div>
```

---

## 6. Checklist Sebelum Commit

```
[ ] Layout: Flex untuk 1D, Grid untuk 2D
[ ] Responsif: Mobile-first (flex-col → md:flex-row)
[ ] Text safety: truncate/line-clamp pada dynamic content
[ ] Flex child: min-w-0 untuk mencegah overflow
[ ] Spacing: Gunakan gap, bukan margin child
[ ] Warna: Tidak ada warna "norak" (red, blue, green polos)
[ ] Dark mode: Setiap warna punya varian dark:
[ ] Animasi: Hover states dengan transition
[ ] Kontras: Teks terbaca (WCAG compliant)
```

---

## 7. Quick Reference: Color Palette

### Netral (Background/Text):

- `slate-50` → `slate-900` (Light)
- `zinc-900` → `zinc-100` (Dark)

### Aksen Brand:

- **Primary:** `indigo-600` / `indigo-500`
- **Secondary:** `violet-600` / `violet-500`

### Semantic:

- **Success:** `emerald-600` / `emerald-400`
- **Error:** `rose-600` / `rose-400`
- **Warning:** `amber-600` / `amber-400`
- **Info:** `sky-600` / `sky-400`

---

## 8. Contoh Komponen Lengkap

```tsx
interface StatCardProps {
  title: string;
  value: string;
  trend: "up" | "down";
  percentage: number;
}

export function StatCard({ title, value, trend, percentage }: StatCardProps) {
  return (
    <div
      className="
      bg-white dark:bg-zinc-800
      border border-slate-200/50 dark:border-zinc-700/50
      rounded-xl shadow-sm
      p-6
      transition-all duration-200
      hover:shadow-md hover:border-slate-300 dark:hover:border-zinc-600
    "
    >
      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
        {title}
      </p>
      <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
        {value}
      </p>
      <div
        className={`
        mt-2 flex items-center gap-1 text-sm font-medium
        ${
          trend === "up"
            ? "text-emerald-600 dark:text-emerald-400"
            : "text-rose-600 dark:text-rose-400"
        }
      `}
      >
        {trend === "up" ? "↑" : "↓"} {percentage}%
        <span className="text-slate-500 dark:text-slate-400 font-normal">
          vs last month
        </span>
      </div>
    </div>
  );
}
```

---

> [!TIP]
> Gunakan `cn()` dari `@/lib/utils` untuk conditional classes agar kode lebih bersih.

> [!IMPORTANT]
> WAJIB sertakan `dark:` variant untuk setiap warna. User bisa menggunakan dark mode.
