"use client";

import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type FormEvent,
} from "react";
import { useUiTheme } from "@/components/ThemeProvider";

export function useRegisterForm() {
    const [notice, setNotice] = useState("");
    const { theme, setTheme } = useUiTheme();
    const [profilePicture, setProfilePicture] = useState<File | null>(null);
    const [profilePicturePreview, setProfilePicturePreview] =
        useState<string | null>(null);
    const profilePicturePreviewRef = useRef<string | null>(null);

    useEffect(() => {
        return () => {
            if (profilePicturePreviewRef.current) {
                URL.revokeObjectURL(profilePicturePreviewRef.current);
            }
        };
    }, []);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setNotice("Registration is not connected yet. Please check back soon.");
    }

    function handleProfilePictureChange(event: ChangeEvent<HTMLInputElement>) {
        const selectedFile = event.target.files?.[0] ?? null;

        if (profilePicturePreviewRef.current) {
            URL.revokeObjectURL(profilePicturePreviewRef.current);
        }

        const previewUrl = selectedFile
            ? URL.createObjectURL(selectedFile)
            : null;
        profilePicturePreviewRef.current = previewUrl;
        setProfilePicture(selectedFile);
        setProfilePicturePreview(previewUrl);
    }

    function handleDarkModeChange(isDark: boolean) {
        setTheme(isDark ? "dark" : "light");
    }

    return {
        notice,
        theme,
        profilePicture,
        profilePicturePreview,
        handleSubmit,
        handleProfilePictureChange,
        handleDarkModeChange,
    };
}
