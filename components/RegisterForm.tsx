"use client";

import Image from "next/image";
import Link from "next/link";
import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type FormEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FormField } from "@/components/ui/forms";
import { Switch } from "@/components/ui/primitives";
import { useUiTheme } from "@/components/ThemeProvider";

export function RegisterForm() {
    const [notice, setNotice] = useState("");
    const { theme, setTheme } = useUiTheme();
    const [profilePicture, setProfilePicture] = useState<File | null>(null);
    const [profilePicturePreview, setProfilePicturePreview] = useState<string | null>(null);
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

    function handleProfilePictureChange(
        event: ChangeEvent<HTMLInputElement>,
    ) {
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

    return (
        <main
            className="min-h-dvh bg-background text-foreground transition-colors duration-300"
        >
            <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col items-center justify-center gap-3 px-4 py-4 sm:gap-4 sm:px-8 sm:py-5">
                <div className="flex w-full max-w-5xl items-center justify-between md:justify-end">
                    <Link
                        href="/"
                        aria-label="SARTHI home"
                        className="inline-flex rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent) md:hidden"
                    >
                        <Image
                            src="/sarthi-logo-v2.png"
                            alt="SARTHI — One platform. Everything in sync."
                            width={1152}
                            height={768}
                            sizes="112px"
                            className="h-auto w-28"
                        />
                    </Link>
                    <Switch
                        checked={theme === "dark"}
                        onCheckedChange={(isDark) =>
                            setTheme(isDark ? "dark" : "light")
                        }
                        label="Dark mode"
                    />
                </div>
                <section className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-(--border) bg-(--surface) shadow-2xl shadow-black/10 transition-colors duration-300 md:grid-cols-2">
                    <aside className="relative hidden flex-col justify-between overflow-hidden bg-(--surface-elevated) px-7 py-8 text-foreground md:flex lg:px-12 lg:py-12">
                        <div
                            aria-hidden="true"
                            className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-(--accent)/20"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-(--accent)/20"
                        />
                        <Link
                            href="/"
                            aria-label="SARTHI home"
                            className="relative z-10 inline-flex w-fit rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
                        >
                            <Image
                                src="/sarthi-logo-v2.png"
                                alt="SARTHI — One platform. Everything in sync."
                                width={1152}
                                height={768}
                                sizes="(max-width: 1023px) 160px, 192px"
                                className="h-auto w-40 sm:w-48"
                            />
                        </Link>

                        <div className="relative z-10 mt-8 max-w-md lg:mt-0">
                            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-(--accent)">
                                One platform. Everything in sync.
                            </p>
                            <h1 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                                Make room for a more connected day.
                            </h1>
                            <p className="mt-4 max-w-sm text-sm leading-6 text-(--muted) sm:text-base">
                                Bring your plans, your people, and the details
                                that matter together with SARTHI.
                            </p>
                        </div>

                        <p className="relative z-10 mt-8 hidden text-xs text-(--muted) lg:block">
                            © SARTHI
                        </p>
                    </aside>

                    <div className="flex items-center justify-center px-5 py-5 sm:px-8 sm:py-7 lg:px-10 lg:py-8">
                        <div className="w-full max-w-md">
                            <p className="text-sm font-medium text-(--accent)">
                                Start your journey
                            </p>
                            <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                                Create your account
                            </h2>
                            <p className="mt-2 text-sm leading-5 text-(--muted)">
                                A few details and you&apos;re ready to get started.
                            </p>

                            <form
                                onSubmit={handleSubmit}
                                className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3"
                            >
                                <FormField
                                    label="Name"
                                    htmlFor="name"
                                    className="min-w-0"
                                >
                                    <Input
                                        id="name"
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        placeholder="Your name"
                                        required
                                        className="w-full min-w-0 px-3 py-2.5"
                                    />
                                </FormField>

                                <FormField
                                    label="Email"
                                    htmlFor="email"
                                    className="min-w-0"
                                >
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="you@example.com"
                                        required
                                        className="w-full min-w-0 px-3 py-2.5"
                                    />
                                </FormField>

                                <FormField
                                    label="Mobile"
                                    htmlFor="mobile"
                                    className="min-w-0"
                                >
                                    <Input
                                        id="mobile"
                                        name="mobile"
                                        type="tel"
                                        autoComplete="tel"
                                        placeholder="Phone number"
                                        required
                                        className="w-full min-w-0 px-3 py-2.5"
                                    />
                                </FormField>

                                <FormField
                                    label="Password"
                                    htmlFor="password"
                                    className="min-w-0"
                                >
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="new-password"
                                        placeholder="Create a password"
                                        required
                                        className="w-full min-w-0 px-3 py-2.5"
                                    />
                                </FormField>

                                <FormField
                                    label="Profile picture"
                                    htmlFor="profilePicture"
                                    className="col-span-2 min-w-0"
                                >
                                    <div className="flex items-center gap-3 rounded-xl border border-dashed border-(--border) bg-(--surface-elevated) p-3 transition-colors focus-within:border-(--accent) focus-within:ring-2 focus-within:ring-(--accent)">
                                        <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-(--border) bg-(--surface)">
                                            {profilePicturePreview ? (
                                                <Image
                                                    src={profilePicturePreview}
                                                    alt="Selected profile picture preview"
                                                    fill
                                                    unoptimized
                                                    sizes="56px"
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <svg
                                                    aria-hidden="true"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    className="size-6 text-(--muted)"
                                                >
                                                    <circle
                                                        cx="12"
                                                        cy="8"
                                                        r="3.25"
                                                        stroke="currentColor"
                                                        strokeWidth="1.5"
                                                    />
                                                    <path
                                                        d="M5.5 20c.5-3.1 3-5 6.5-5s6 1.9 6.5 5"
                                                        stroke="currentColor"
                                                        strokeLinecap="round"
                                                        strokeWidth="1.5"
                                                    />
                                                </svg>
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p
                                                className="truncate text-sm font-medium"
                                                title={profilePicture?.name}
                                            >
                                                {profilePicture?.name ??
                                                    "Choose an image from your device"}
                                            </p>
                                            <p className="mt-0.5 text-xs text-(--muted)">
                                                PNG, JPG, or WEBP
                                            </p>
                                            <label
                                                htmlFor="profilePicture"
                                                className="mt-1 inline-flex cursor-pointer text-sm font-semibold text-(--accent) hover:underline"
                                            >
                                                Browse files
                                            </label>
                                            <input
                                                id="profilePicture"
                                                name="profilePicture"
                                                type="file"
                                                accept="image/*"
                                                required
                                                aria-label="Profile picture"
                                                onChange={
                                                    handleProfilePictureChange
                                                }
                                                className="sr-only"
                                            />
                                        </div>
                                    </div>
                                </FormField>

                                <Button
                                    type="submit"
                                    className="col-span-2 inline-flex w-full items-center justify-center rounded-xl bg-(--accent) px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                                >
                                    Create account
                                </Button>

                                {notice && (
                                    <p
                                        aria-live="polite"
                                        className="col-span-2 text-center text-sm text-(--muted)"
                                    >
                                        {notice}
                                    </p>
                                )}
                            </form>

                            <p className="mt-3 text-center text-sm text-(--muted)">
                                Already have an account?{" "}
                                <Link
                                    href="/login"
                                    className="font-semibold text-(--accent) underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
