"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
const koffi_1 = __importDefault(require("koffi"));
const user32 = koffi_1.default.load('user32.dll');
// --- Types & Constants ---
const Handle = 'intptr_t';
const UPtr = 'uintptr_t';
const SWP_NOSIZE = 0x0001;
const SWP_NOMOVE = 0x0002;
const SWP_SHOWWINDOW = 0x0040;
const HWND_TOPMOST = -1;
// --- Minimal Function Definitions ---
// Only what we strictly need to avoid crashes
const FindWindowA = user32.func('__stdcall', 'FindWindowA', Handle, ['str', 'str']);
const SetParent = user32.func('__stdcall', 'SetParent', Handle, [Handle, Handle]);
const SetWindowPos = user32.func('__stdcall', 'SetWindowPos', 'bool', [Handle, Handle, 'int', 'int', 'int', 'int', 'uint']);
let mainWindow = null;
let cachedWallpaperHandle = 0;
function findWallpaperWindow() {
    console.log('[WallTask] Finding Progman...');
    const progman = FindWindowA('Progman', null);
    console.log('[WallTask] Progman Handle:', progman);
    if (!progman) {
        console.error('[WallTask] Progman NOT found. Desktop might be missing?');
        return 0;
    }
    // Minimal / Safe approach: Just return Progman.
    // This places the window behind desktop icons.
    // Robustness > Perfection for now.
    return progman;
}
function createWindow() {
    const { width, height } = electron_1.screen.getPrimaryDisplay().workAreaSize;
    mainWindow = new electron_1.BrowserWindow({
        width: width,
        height: height,
        x: 0,
        y: 0,
        frame: false,
        transparent: true,
        skipTaskbar: true,
        hasShadow: false,
        webPreferences: {
            preload: path_1.default.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
        },
    });
    mainWindow.setBounds({ x: 0, y: 0, width: width, height: height });
    mainWindow.setIgnoreMouseEvents(true, { forward: true });
    const url = process.env.VITE_DEV_SERVER_URL || 'http://localhost:5173';
    mainWindow.loadURL(url);
}
let isOverlay = false;
function toggleMode() {
    if (!mainWindow)
        return;
    const hwnd = mainWindow.getNativeWindowHandle().readInt32LE();
    if (isOverlay) {
        // -> Wallpaper
        if (!cachedWallpaperHandle) {
            cachedWallpaperHandle = findWallpaperWindow();
        }
        // Safety check
        if (cachedWallpaperHandle === hwnd) {
            // Prevent accidental loop
            return;
        }
        try {
            console.log('[WallTask] Attaching to:', cachedWallpaperHandle);
            // SetParent to Progman
            SetParent(hwnd, cachedWallpaperHandle);
        }
        catch (err) {
            console.error(err);
        }
        mainWindow.setAlwaysOnTop(false);
        isOverlay = false;
        mainWindow.webContents.send('mode-change', 'wallpaper');
    }
    else {
        // -> Overlay
        try {
            SetParent(hwnd, 0);
            SetWindowPos(hwnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_SHOWWINDOW);
        }
        catch (err) {
            console.error(err);
        }
        mainWindow.setAlwaysOnTop(true, 'screen-saver');
        mainWindow.focus();
        isOverlay = true;
        mainWindow.webContents.send('mode-change', 'overlay');
    }
}
electron_1.app.whenReady().then(() => {
    setTimeout(() => {
        createWindow();
        try {
            cachedWallpaperHandle = findWallpaperWindow();
        }
        catch (e) {
            console.error(e);
        }
    }, 500);
    electron_1.globalShortcut.register('Alt+Space', () => {
        toggleMode();
    });
    electron_1.ipcMain.on('set-ignore-mouse-events', (event, ignore, options) => {
        const win = electron_1.BrowserWindow.fromWebContents(event.sender);
        win?.setIgnoreMouseEvents(ignore, options);
    });
});
electron_1.app.on('will-quit', () => {
    if (mainWindow) {
        try {
            const hwnd = mainWindow.getNativeWindowHandle().readInt32LE();
            SetParent(hwnd, 0);
        }
        catch (e) { }
    }
});
