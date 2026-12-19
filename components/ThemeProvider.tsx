"use client";

import {
    createContext,
    useContext,
    useSyncExternalStore,
    type ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const themeStorageKey = "sarthi-ui-theme";
const ThemeContext = createContext<ThemeContextValue | null>(null);
const themeListeners = new Set<() => void>();

function subscribeToTheme(listener: () => void) {
    themeListeners.add(listener);
    return () => themeListeners.delete(listener);
}

function getThemeSnapshot(): Theme {
    return sessionStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): Theme {
    return "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const theme = useSyncExternalStore(
        subscribeToTheme,
        getThemeSnapshot,
        getServerThemeSnapshot,
    );

    function setTheme(nextTheme: Theme) {
        sessionStorage.setItem(themeStorageKey, nextTheme);
        themeListeners.forEach((listener) => listener());
    }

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
