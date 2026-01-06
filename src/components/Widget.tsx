import { motion } from 'framer-motion'

interface WidgetProps {
    id: string
    position: { x: number; y: number }
    mode: 'wallpaper' | 'overlay'
    textColor: string
    onDragEnd: (id: string, x: number, y: number) => void
}

export default function Widget({ id, position, mode, textColor, onDragEnd }: WidgetProps) {
    return (
        <motion.div
            layout
            drag
            dragMomentum={false}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{
                scale: mode === 'overlay' ? 1.1 : 1,
                opacity: 1,
                x: position.x,
                y: position.y
            }}
            transition={{ type: 'spring', damping: 20 }}
            className={`
        pointer-events-auto cursor-default
        bg-gray-900/80 backdrop-blur-md border border-white/10
        rounded-2xl p-6 shadow-2xl
        w-96 flex flex-col gap-4
        ${mode === 'overlay' ? 'ring-2 ring-blue-500' : ''}
      `}
            onDragEnd={(_, info) => {
                onDragEnd(id, info.point.x, info.point.y)
            }}
            onMouseEnter={() => {
                window.electron?.setIgnoreMouseEvents(false)
            }}
            onMouseLeave={() => {
                // Keep mouse events enabled for now
            }}
        >
            <div className="flex justify-between items-center">
                <h2
                    className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400"
                    style={{ color: textColor }}
                >
                    WallTask
                </h2>
                <span className="text-xs text-gray-400 uppercase tracking-widest px-2 py-1 bg-white/5 rounded">
                    {mode}
                </span>
            </div>

            <div className="space-y-2">
                <div className="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group">
                    <div
                        className="text-sm font-medium text-gray-200 group-hover:text-blue-300"
                        style={{ color: textColor }}
                    >
                        New Task
                    </div>
                    <div className="text-xs text-gray-500">Press Alt+Space to toggle modes</div>
                </div>

                <input
                    type="text"
                    placeholder="Add a quick note..."
                    className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    style={{ color: textColor }}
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
    )
}
