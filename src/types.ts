export interface ThemePreferences {
    backgroundColor?: string
    backgroundImage?: string
    textColor: string
}

export interface WidgetPosition {
    id: string
    x: number
    y: number
}

export interface AppPreferences {
    theme: ThemePreferences
    widgetPositions: WidgetPosition[]
}

export const DEFAULT_THEME: ThemePreferences = {
    backgroundColor: undefined,
    backgroundImage: undefined,
    textColor: '#ffffff'
}

export const DEFAULT_WIDGET_POSITIONS: WidgetPosition[] = [
    { id: 'widget-1', x: 0, y: 0 },
    { id: 'widget-2', x: 0, y: 0 }
]
