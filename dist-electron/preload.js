"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld('electron', {
    setIgnoreMouseEvents: (ignore, options) => electron_1.ipcRenderer.send('set-ignore-mouse-events', ignore, options),
    onModeChange: (callback) => electron_1.ipcRenderer.on('mode-change', (_event, mode) => callback(mode))
});
