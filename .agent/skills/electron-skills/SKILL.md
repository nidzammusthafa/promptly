# Skill: electron-skills

## Deskripsi
Panduan komprehensif pengembangan aplikasi desktop menggunakan Electron, dengan fokus khusus pada arsitektur "Backend-in-Frontend" (menjalankan server lokal sebagai child process). Mencakup pola manajemen proses, IPC yang aman, dan strategi packaging produksi.

## Kapan Menggunakan Skill Ini
- Saat membangun atau memodifikasi struktur folder `desktop`.
- Saat mengimplementasikan komunikasi antara UI (Renderer) dan System (Main).
- Saat mengelola lifecycle child process (seperti server NestJS atau database).
- Saat melakukan konfigurasi build dan packaging (`electron-builder`).

## 1. Arsitektur Proses

Aplikasi Electron memiliki dua jenis proses utama yang harus dipisahkan tanggung jawabnya:

### Main Process (`src/main/`)
- **Tanggung Jawab:**
  - Manajemen Lifecycle Aplikasi (Startup, Shutdown).
  - Manajemen Jendela (BrowserWindow).
  - Operasi Sistem File & Native API.
  - **Orkestrasi Server:** Menjalankan dan memantau proses `server/main.exe`.
- **Best Practice:** Jangan lakukan pemrosesan berat di sini yang memblokir event loop. Gunakan `worker_threads` atau child process.

### Renderer Process (`src/renderer/` & Next.js)
- **Tanggung Jawab:**
  - Antarmuka Pengguna (UI/UX).
  - Logika Presentasi.
  - Komunikasi ke Server via HTTP/WebSocket.
- **Security:** Selalu aktifkan `contextIsolation: true` dan `nodeIntegration: false`.

### Preload Script (`src/preload/`)
- **Tanggung Jawab:**
  - Jembatan aman antara Main dan Renderer.
  - Mengekspos API terbatas melalui `contextBridge`.

## 2. Pola IPC (Inter-Process Communication)

Gunakan pola `ipcMain.handle` dan `ipcRenderer.invoke` untuk komunikasi dua arah (Request-Response).

### Di Main Process (`ipc-handlers.ts`)
```typescript
import { ipcMain } from 'electron';

export function setupIpcHandlers() {
  ipcMain.handle('app:getVersion', () => {
    return app.getVersion();
  });

  ipcMain.handle('server:getStatus', () => {
    // Return status object
  });
}
```

### Di Preload (`index.ts`)
```typescript
import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  getVersion: () => ipcRenderer.invoke('app:getVersion'),
  getServerStatus: () => ipcRenderer.invoke('server:getStatus'),
  onLog: (callback) => ipcRenderer.on('log', (_event, value) => callback(value)),
});
```

### Di Renderer (React/Next.js)
```typescript
const version = await window.electronAPI.getVersion();
```

## 3. Manajemen Server Backend (Child Process)

Untuk aplikasi seperti WazapSuite yang mem-bundle server NestJS:

### Spawning Strategy
- Gunakan `child_process.spawn` bukan `exec`.
- **CWD (Current Working Directory):** Sangat penting! Set ke folder tempat `.exe` berada agar dependency (`node_modules`) ditemukan.
- **Environment:** Inject variable seperti `PORT`, `DATABASE_URL` secara eksplisit.

### Graceful Shutdown
Pastikan server mati saat aplikasi ditutup.
```typescript
app.on('before-quit', async (e) => {
  e.preventDefault(); // Tunda quit
  await serverManager.stop(); // Kirim SIGTERM ke child process
  app.exit(); // Quit paksa
});
```

### Stdout Piping
Pipe output server ke logger Electron agar bisa didebug oleh user.
```typescript
serverProcess.stdout.on('data', (data) => {
  mainWindow.webContents.send('log', data.toString());
});
```

## 4. Keamanan & Produksi

### Anti-Reverse Engineering (Basic)
- **ASAR:** Pastikan `asar: true` di konfigurasi `electron-builder`. Ini membungkus source code Electron dalam satu file arsip read-only.
- **V8 Snapshot (Advanced):** Pertimbangkan menggunakan V8 snapshots untuk menyembunyikan logika core JS (sudah dilakukan via Node.js SEA untuk server).

### Content Security Policy (CSP)
Set CSP di `index.html` atau via header HTTP untuk mencegah XSS.
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; connect-src 'self' http://localhost:*" />
```
*Note: Izinkan `http://localhost:*` dan `ws://localhost:*` untuk koneksi ke server lokal.*

## 5. Konfigurasi Packaging (`electron-builder`)

Contoh konfigurasi untuk menyertakan resource eksternal (Server EXE):

```javascript
// electron-builder.config.js
module.exports = {
  // ...
  extraResources: [
    {
      from: "resources/server.zip", // Server yang sudah disiapkan
      to: "server.zip"
    }
  ],
  asar: true,
  win: {
    target: "nsis",
    requestedExecutionLevel: "asInvoker" // Jangan minta admin kecuali perlu
  }
}
```

## Referensi Path
- **Development:** `process.cwd()` / `resources/`
- **Production (Installed):** `process.resourcesPath` (Folder resources di dalam install directory)
- **Data User:** `app.getPath('userData')` (AppData/Roaming). *Simpan database di sini!*
