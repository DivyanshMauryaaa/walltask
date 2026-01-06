import { DEFAULT_WIDGET_POSITIONS, type ThemePreferences, type WidgetPosition, DEFAULT_THEME } from '../types'

const THEME_KEY = 'walltask-theme'
const WIDGET_POSITIONS_KEY = 'walltask-widget-positions'

/**
 * Get theme preferences from localStorage
 */
export function getThemePreferences(): ThemePreferences {
    try {
        const stored = localStorage.getItem(THEME_KEY)
        if (stored) {
            return { ...DEFAULT_THEME, ...JSON.parse(stored) }
        }
    } catch (error) {
        console.error('Error loading theme preferences:', error)
    }
    return DEFAULT_THEME
}

/**
 * Save theme preferences to localStorage
 */
export function saveThemePreferences(theme: ThemePreferences): void {
    try {
        localStorage.setItem(THEME_KEY, JSON.stringify(theme))
    } catch (error) {
        console.error('Error saving theme preferences:', error)
    }
}

/**
 * Get widget positions from localStorage
 */
export function getWidgetPositions(): WidgetPosition[] {
    try {
        const stored = localStorage.getItem(WIDGET_POSITIONS_KEY)
        if (stored) {
            return JSON.parse(stored)
        }
    } catch (error) {
        console.error('Error loading widget positions:', error)
    }
    return DEFAULT_WIDGET_POSITIONS
}

/**
 * Save widget positions to localStorage
 */
export function saveWidgetPositions(positions: WidgetPosition[]): void {
    try {
        localStorage.setItem(WIDGET_POSITIONS_KEY, JSON.stringify(positions))
    } catch (error) {
        console.error('Error saving widget positions:', error)
    }
}

/**
 * Reset all preferences to defaults
 */
export function resetPreferences(): void {
    try {
        localStorage.removeItem(THEME_KEY)
        localStorage.removeItem(WIDGET_POSITIONS_KEY)
    } catch (error) {
        console.error('Error resetting preferences:', error)
    }
}
