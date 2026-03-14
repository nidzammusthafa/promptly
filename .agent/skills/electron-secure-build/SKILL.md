---
name: electron-secure-build
description: Secure Electron development and distribution with protection against reverse engineering.
triggers:
  - electron
  - electron-builder
  - obfuscation
  - bytenode
  - asar
  - security hardening
  - build exe
---

# Electron Secure Development & Build Skill

## Overview
This skill provides a comprehensive guide for building Electron applications and securing them against reverse engineering. It covers architectural security, code obfuscation, and bytecode compilation.

## 1. Secure Architecture (Hardening)
Always follow the principle of least privilege.
- **Context Isolation:** Always set `contextIsolation: true` in `webPreferences`.
- **Sandbox:** Enable `sandbox: true` for renderer processes.
- **IPC Communication:** Use `contextBridge` to expose only necessary APIs to the renderer.
  ```javascript
  // preload.js
  const { contextBridge, ipcRenderer } = require('electron');
  contextBridge.exposeInMainWorld('api', {
    send: (channel, data) => ipcRenderer.send(channel, data),
  });
  ```

## 2. Protection Against Reverse Engineering
Electron apps are typically easy to reverse engineer because the `.asar` file is just a simple archive. Use these techniques to protect your IP:

### A. Code Obfuscation
Use `javascript-obfuscator` to make the source code unreadable.
- **Tool:** `npm install --save-dev javascript-obfuscator`
- **Tip:** Obfuscate the code *before* bundling.

### B. V8 Bytecode Compilation (Bytenode)
The most effective way to prevent source code theft is to compile it into V8 bytecode.
- **Tool:** `bytenode`
- **Workflow:**
  1. Compile your `.js` files into `.jsc` (bytecode).
  2. In your entry point, require `bytenode` and then load the `.jsc` file.
  ```javascript
  // main.js (loader)
  require('bytenode');
  require('./main.jsc');
  ```

### C. Native Modules (C++/Rust)
For highly sensitive logic (e.g., license checks, cryptography), use Node-API (N-API) to write modules in C++ or Rust. These are compiled to machine code, making them significantly harder to reverse engineer than JavaScript.

## 3. Secure Bundling (.exe)
Use `electron-builder` for packaging with security checks.
- **ASAR Integrity:** Enable ASAR integrity checking to prevent tampering with the archive.
- **Code Signing:** Always sign your `.exe` with a certificate to prevent "Unknown Publisher" warnings and ensure binary integrity.

### Sample `electron-builder` Config:
```json
{
  "asar": true,
  "asarUnpack": ["**/*.node"],
  "win": {
    "target": "nsis",
    "signingHashAlgorithms": ["sha256"]
  }
}
```

## Best Practices
1. **Never store secrets** (API keys, DB credentials) in client-side code. Use a backend or secure vault.
2. **Disable DevTools** in production builds.
3. **Verify App Integrity** on startup using hashes or signatures.
4. **Anti-Debugging:** Implement checks to see if a debugger is attached and exit if so.
