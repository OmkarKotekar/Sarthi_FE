"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const themeStorageKey = "sarthi-ui-theme";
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

export function useThemeProvider() {
    const theme = useSyncExternalStore(
        subscribeToTheme,
        getThemeSnapshot,
        getServerThemeSnapshot,
    );

    function setTheme(nextTheme: Theme) {
        sessionStorage.setItem(themeStorageKey, nextTheme);
        themeListeners.forEach((listener) => listener());
    }

    return { theme, setTheme };
}
