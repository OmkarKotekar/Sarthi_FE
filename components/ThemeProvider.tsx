"use client";

import {
    createContext,
    useContext,
    type ReactNode,
} from "react";
import { useThemeProvider, type Theme } from "@/hooks/useThemeProvider";

interface ThemeContextValue {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const { theme, setTheme } = useThemeProvider();

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            <div
                data-ui-theme={theme}
                className="ui-theme min-h-dvh bg-background text-foreground"
            >
                {children}
            </div>
        </ThemeContext.Provider>
    );
}

export function useUiTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useUiTheme must be used within a ThemeProvider");
    }
    return context;
}
