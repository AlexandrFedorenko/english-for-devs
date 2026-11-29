// Exposes a few desktop-only settings to the course page (Налаштування).
// Sandboxed preloads must be CommonJS, so require() is needed here.
/* eslint-disable @typescript-eslint/no-require-imports */
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("helpEnglishDesktop", {
  getPreferences: () => ipcRenderer.invoke("preferences:get"),
  setPreferences: (changes) => ipcRenderer.invoke("preferences:set", changes),
  chooseSyncFolder: () => ipcRenderer.invoke("sync:choose"),
});
