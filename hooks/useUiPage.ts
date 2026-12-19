"use client";

import { useState } from "react";
import { useUiTheme } from "@/components/ThemeProvider";

export function useCodeExample() {
    const [copyMessage, setCopyMessage] = useState("");

    async function copyCode(code: string) {
        try {
            await navigator.clipboard.writeText(code);
            setCopyMessage("Copied");
        } catch {
            setCopyMessage("Could not copy code");
        }
    }

    return { copyMessage, copyCode };
}

export function useUiDocumentationPage() {
    const [buttonMessage, setButtonMessage] = useState("");
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const { theme, setTheme } = useUiTheme();

    function setLightTheme() {
        setTheme("light");
    }

    function setDarkTheme() {
        setTheme("dark");
    }

    return {
        buttonMessage,
        setButtonMessage,
        selectedDate,
        setSelectedDate,
        theme,
        setLightTheme,
        setDarkTheme,
    };
}
