/// <reference types="vite/client" />

interface Window {
    electron: {
        setIgnoreMouseEvents: (ignore: boolean, options?: { forward: boolean }) => void
        onModeChange: (callback: (mode: 'wallpaper' | 'overlay') => void) => void
    }
}
