/* The application menu, in Ukrainian; macOS gets its own app menu. */
import { app, Menu, shell } from "electron";
import { restoreBackup, saveBackup } from "./backup.mjs";
import { dataDir, isMac, logPath } from "./context.mjs";
import { chooseSyncFolder } from "./sync.mjs";
import { checkForUpdates } from "./updates.mjs";

export function buildMenu() {
  const checkUpdates = { label: "Перевірити оновлення…", click: () => checkForUpdates(true) };
  const file = {
    label: "Файл",
    submenu: [
      { label: "Зберегти резервну копію…", accelerator: "CmdOrCtrl+S", click: saveBackup },
      { label: "Відновити з копії…", click: restoreBackup },
      { label: "Папка синхронізації…", click: chooseSyncFolder },
      { type: "separator" },
      { label: "Відкрити папку з даними", click: () => shell.openPath(dataDir()) },
      { label: "Відкрити журнал роботи", click: () => shell.openPath(logPath()) },
      ...(isMac ? [] : [checkUpdates, { type: "separator" }, { role: "quit", label: "Вийти" }]),
    ],
  };
  const macApp = {
    label: app.name,
    submenu: [
      { role: "about", label: "Про Help English" },
      checkUpdates,
      { type: "separator" },
      { role: "hide", label: "Сховати" },
      { role: "hideOthers", label: "Сховати інші" },
      { type: "separator" },
      { role: "quit", label: "Вийти" },
    ],
  };
  const template = [
    ...(isMac ? [macApp] : []),
    file,
    {
      label: "Редагування",
      submenu: [
        { role: "undo", label: "Скасувати" },
        { role: "redo", label: "Повторити" },
        { type: "separator" },
        { role: "cut", label: "Вирізати" },
        { role: "copy", label: "Копіювати" },
        { role: "paste", label: "Вставити" },
        { role: "selectAll", label: "Виділити все" },
      ],
    },
    {
      label: "Вигляд",
      submenu: [
        { role: "reload", label: "Оновити" },
        { type: "separator" },
        { role: "resetZoom", label: "Звичайний розмір" },
        { role: "zoomIn", label: "Збільшити" },
        { role: "zoomOut", label: "Зменшити" },
        { type: "separator" },
        { role: "togglefullscreen", label: "На весь екран" },
      ],
    },
    { role: "windowMenu", label: "Вікно" },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}
