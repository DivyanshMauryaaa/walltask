import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Widget from './components/Widget'
import SettingsPanel from './components/SettingsPanel'
import type { ThemePreferences, WidgetPosition } from './types'
import { DEFAULT_THEME, DEFAULT_WIDGET_POSITIONS } from './types'
import {
  getThemePreferences,
  saveThemePreferences,
  getWidgetPositions,
  saveWidgetPositions,
  resetPreferences
} from './utils/localStorage'

function App() {
  const [mode, setMode] = useState<'wallpaper' | 'overlay'>('wallpaper')
  const [theme, setTheme] = useState<ThemePreferences>(DEFAULT_THEME)
  const [widgetPositions, setWidgetPositions] = useState<WidgetPosition[]>(DEFAULT_WIDGET_POSITIONS)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedTheme = getThemePreferences()
    const savedPositions = getWidgetPositions()

    setTheme(savedTheme)
    setWidgetPositions(savedPositions)
  }, [])

  // Listen for mode changes from Electron Main
  useEffect(() => {
    window.electron?.onModeChange((newMode) => {
      setMode(newMode)
      console.log('Mode changed to:', newMode)
    })
  }, [])

  // Handle theme changes
  const handleThemeChange = (newTheme: ThemePreferences) => {
    setTheme(newTheme)
    saveThemePreferences(newTheme)
  }

  // Handle widget drag end
  const handleWidgetDragEnd = (id: string, x: number, y: number) => {
    const newPositions = widgetPositions.map(pos =>
      pos.id === id ? { ...pos, x, y } : pos
    )
    setWidgetPositions(newPositions)
    saveWidgetPositions(newPositions)
  }

  // Handle reset
  const handleReset = () => {
    resetPreferences()
    setTheme(DEFAULT_THEME)
    setWidgetPositions(DEFAULT_WIDGET_POSITIONS)
  }

  // Calculate background style
  const backgroundStyle: React.CSSProperties = {
    backgroundColor: theme.backgroundColor,
    backgroundImage: theme.backgroundImage ? `url(${theme.backgroundImage})` : undefined,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }

  return (
    <div
      className="w-full h-full relative font-sans"
      style={backgroundStyle}
    >
      {/* Overlay backdrop in overlay mode */}
      {mode === 'overlay' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black pointer-events-none"
        />
      )}

      {/* Settings Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsSettingsOpen(true)}
        className="fixed top-6 right-6 z-30 p-3 bg-gray-900/80 backdrop-blur-md border border-white/10 rounded-xl shadow-lg hover:bg-gray-800/80 transition-colors pointer-events-auto"
        title="Open Settings"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke={theme.textColor}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      </motion.button>

      {/* Widget Container */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="flex gap-8">
          {widgetPositions.map((position) => (
            <Widget
              key={position.id}
              id={position.id}
              position={position}
              mode={mode}
              textColor={theme.textColor}
              onDragEnd={handleWidgetDragEnd}
            />
          ))}
        </div>
      </div>

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        onThemeChange={handleThemeChange}
        onReset={handleReset}
      />
    </div>
  )
}

export default App

