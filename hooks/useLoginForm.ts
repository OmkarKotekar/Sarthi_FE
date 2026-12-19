"use client";

import { useState, type FormEvent } from "react";
import { useUiTheme } from "@/components/ThemeProvider";

export function useLoginForm() {
    const [notice, setNotice] = useState("");
    const { theme, setTheme } = useUiTheme();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setNotice("Sign-in is not connected yet. Please check back soon.");
    }

    function handleDarkModeChange(isDark: boolean) {
        setTheme(isDark ? "dark" : "light");
    }

    return {
        notice,
        theme,
        handleSubmit,
        handleDarkModeChange,
    };
}
