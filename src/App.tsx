import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function App() {
  const [mode, setMode] = useState<'wallpaper' | 'overlay'>('wallpaper')

  useEffect(() => {
    // Listen for mode changes from Electron Main
    window.electron?.onModeChange((newMode) => {
      setMode(newMode)
      console.log('Mode changed to:', newMode)
    })
  }, [])

  return (
    <div className="w-full h-full relative font-sans text-white">
      {/* 
        This is the "Background" of the request. 
        In strict Wallpaper mode, this is invisible or just a container.
        In Overlay mode, we might want a dim backdrop? 
        The user said: "overlapping the current window".
      */}
      {mode === 'overlay' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black pointer-events-none"
        />
      )}
      {mode === 'wallpaper' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black"
        />
      )}

      {/* Widget Container */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* 
          The Widget itself.
          It must catch pointer events.
        */}
        <div>
          <motion.div
            layout
            drag
            dragMomentum={false}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{
              scale: mode === 'overlay' ? 1.1 : 1,
              opacity: 1
            }}
            transition={{ type: 'spring', damping: 20 }}
            className={`
             pointer-events-auto cursor-default
             bg-gray-900/80 backdrop-blur-md border border-white/10
             rounded-2xl p-6 shadow-2xl
             w-96 flex flex-col gap-4
             ${mode === 'overlay' ? 'ring-2 ring-blue-500' : ''}
           `}
            onMouseEnter={() => {
              // In wallpaper mode, we want to ensure we capture mouse?
              // Actually index.css handles click-through usually if we use setIgnoreMouseEvents,
              // but here we are strictly in a window that is "behind" or "on top".
              // If we are "wallpaper", we are behind icons.
              // If we are behind icons, we might NOT get mouse events if an icon is above us.
              // But otherwise we should.
              window.electron?.setIgnoreMouseEvents(false)
            }}
            onMouseLeave={() => {
              // Pass through if we leave the widget?
              // Only if we want the "desktop" to be clickable behind the widget.
              // For now, let's keep it simple.
              // window.electron?.setIgnoreMouseEvents(true, { forward: true })
            }}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                WallTask
              </h2>
              <span className="text-xs text-gray-400 uppercase tracking-widest px-2 py-1 bg-white/5 rounded">
                {mode}
              </span>
            </div>

            <div className="space-y-2">
              <div className="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="text-sm font-medium text-gray-200 group-hover:text-blue-300">New Task</div>
                <div className="text-xs text-gray-500">Press Alt+Space to toggle modes</div>
              </div>

              <input
                type="text"
                placeholder="Add a quick note..."
                className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />

              <div className="flex gap-2 mt-4">
                <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-1.5 rounded-lg text-sm font-medium transition-colors">
                  Action A
                </button>
                <button className="flex-1 bg-white/10 hover:bg-white/20 text-white py-1.5 rounded-lg text-sm font-medium transition-colors">
                  Action B
                </button>
              </div>
            </div>
          </motion.div>
          <motion.div
            layout
            drag
            dragMomentum={false}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{
              scale: mode === 'overlay' ? 1.1 : 1,
              opacity: 1
            }}
            transition={{ type: 'spring', damping: 20 }}
            className={`
             pointer-events-auto cursor-default
             bg-gray-900/80 backdrop-blur-md border border-white/10
             rounded-2xl p-6 shadow-2xl
             w-96 flex flex-col gap-4
             ${mode === 'overlay' ? 'ring-2 ring-blue-500' : ''}
           `}
            onMouseEnter={() => {
              // In wallpaper mode, we want to ensure we capture mouse?
              // Actually index.css handles click-through usually if we use setIgnoreMouseEvents,
              // but here we are strictly in a window that is "behind" or "on top".
              // If we are "wallpaper", we are behind icons.
              // If we are behind icons, we might NOT get mouse events if an icon is above us.
              // But otherwise we should.
              window.electron?.setIgnoreMouseEvents(false)
            }}
            onMouseLeave={() => {
              // Pass through if we leave the widget?
              // Only if we want the "desktop" to be clickable behind the widget.
              // For now, let's keep it simple.
              // window.electron?.setIgnoreMouseEvents(true, { forward: true })
            }}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                WallTask
              </h2>
              <span className="text-xs text-gray-400 uppercase tracking-widest px-2 py-1 bg-white/5 rounded">
                {mode}
              </span>
            </div>

            <div className="space-y-2">
              <div className="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="text-sm font-medium text-gray-200 group-hover:text-blue-300">New Task</div>
                <div className="text-xs text-gray-500">Press Alt+Space to toggle modes</div>
              </div>

              <input
                type="text"
                placeholder="Add a quick note..."
                className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />

              <div className="flex gap-2 mt-4">
                <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-1.5 rounded-lg text-sm font-medium transition-colors">
                  Action A
                </button>
                <button className="flex-1 bg-white/10 hover:bg-white/20 text-white py-1.5 rounded-lg text-sm font-medium transition-colors">
                  Action B
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default App
