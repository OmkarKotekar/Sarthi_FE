import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useUiTheme } from "@/components/ThemeProvider";
import { login } from "@/api/Auth.api";
import { LoginRequest } from "@/types/Auth";

export function useLoginForm() {
    const router = useRouter();
    const [notice, setNotice] = useState("");
    const { theme, setTheme } = useUiTheme();

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const data: LoginRequest = {
            userName: String(formData.get("username") ?? ""),
            email: String(formData.get("email") ?? ""),
            mobile: String(formData.get("mobile") ?? ""),
            password: String(formData.get("password") ?? ""),
        };

        try {
            await login(data);
            router.replace("/dashboard");
        } catch (error) {
            console.error(error);
            setNotice("Login failed. Please check your credentials.");
        }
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
