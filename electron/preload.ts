import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electron', {
    setIgnoreMouseEvents: (ignore: boolean, options?: { forward: boolean }) =>
        ipcRenderer.send('set-ignore-mouse-events', ignore, options),
    onModeChange: (callback: (mode: 'wallpaper' | 'overlay') => void) =>
        ipcRenderer.on('mode-change', (_event: any, mode: any) => callback(mode))
})
