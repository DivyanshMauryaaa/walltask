import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ThemePreferences } from '../types'

interface SettingsPanelProps {
    isOpen: boolean
    onClose: () => void
    theme: ThemePreferences
    onThemeChange: (theme: ThemePreferences) => void
    onReset: () => void
}

export default function SettingsPanel({
    isOpen,
    onClose,
    theme,
    onThemeChange,
    onReset
}: SettingsPanelProps) {
    const [imageUrl, setImageUrl] = useState(theme.backgroundImage || '')

    const handleBackgroundColorChange = (color: string) => {
        onThemeChange({ ...theme, backgroundColor: color, backgroundImage: undefined })
    }

    const handleTextColorChange = (color: string) => {
        onThemeChange({ ...theme, textColor: color })
    }

    const handleImageUrlChange = (url: string) => {
        setImageUrl(url)
        if (url.trim()) {
            onThemeChange({ ...theme, backgroundImage: url, backgroundColor: undefined })
        }
    }

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = (event) => {
                const dataUrl = event.target?.result as string
                setImageUrl(dataUrl)
                onThemeChange({ ...theme, backgroundImage: dataUrl, backgroundColor: undefined })
            }
            reader.readAsDataURL(file)
        }
    }

    const handleReset = () => {
        setImageUrl('')
        onReset()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                        onClick={onClose}
                    />

                    {/* Settings Panel */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: 'spring', damping: 25 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[500px] max-h-[80vh] overflow-y-auto"
                    >
                        <div className="bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
                            {/* Header */}
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                                    Customization
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {/* Background Color */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Background Color
                                </label>
                                <div className="flex gap-3 items-center">
                                    <input
                                        type="color"
                                        value={theme.backgroundColor || '#000000'}
                                        onChange={(e) => handleBackgroundColorChange(e.target.value)}
                                        className="w-16 h-10 rounded-lg cursor-pointer border border-white/10"
                                    />
                                    <input
                                        type="text"
                                        value={theme.backgroundColor || ''}
                                        onChange={(e) => handleBackgroundColorChange(e.target.value)}
                                        placeholder="#000000"
                                        className="flex-1 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Text Color */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Text Color
                                </label>
                                <div className="flex gap-3 items-center">
                                    <input
                                        type="color"
                                        value={theme.textColor}
                                        onChange={(e) => handleTextColorChange(e.target.value)}
                                        className="w-16 h-10 rounded-lg cursor-pointer border border-white/10"
                                    />
                                    <input
                                        type="text"
                                        value={theme.textColor}
                                        onChange={(e) => handleTextColorChange(e.target.value)}
                                        placeholder="#ffffff"
                                        className="flex-1 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Background Image URL */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Background Image URL
                                </label>
                                <input
                                    type="text"
                                    value={imageUrl}
                                    onChange={(e) => handleImageUrlChange(e.target.value)}
                                    placeholder="https://example.com/image.jpg"
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>

                            {/* Background Image Upload */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Or Upload Image
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white file:mr-4 file:py-1 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-600 file:text-white hover:file:bg-blue-500 file:cursor-pointer cursor-pointer"
                                />
                            </div>

                            {/* Preview */}
                            {(theme.backgroundColor || theme.backgroundImage) && (
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Preview
                                    </label>
                                    <div
                                        className="w-full h-24 rounded-lg border border-white/10"
                                        style={{
                                            backgroundColor: theme.backgroundColor,
                                            backgroundImage: theme.backgroundImage ? `url(${theme.backgroundImage})` : undefined,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}
                                    />
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex gap-3">
                                <button
                                    onClick={handleReset}
                                    className="flex-1 bg-red-600/20 hover:bg-red-600/30 text-red-400 py-2.5 rounded-lg text-sm font-medium transition-colors border border-red-500/30"
                                >
                                    Reset to Defaults
                                </button>
                                <button
                                    onClick={onClose}
                                    className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg text-sm font-medium transition-colors"
                                >
                                    Done
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
