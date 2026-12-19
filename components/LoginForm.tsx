"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FormField } from "@/components/ui/forms";
import { Switch } from "@/components/ui/primitives";
import { useUiTheme } from "@/components/ThemeProvider";

export function LoginForm() {
    const [notice, setNotice] = useState("");
    const { theme, setTheme } = useUiTheme();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setNotice("Sign-in is not connected yet. Please check back soon.");
    }

    return (
        <main
            className="min-h-dvh bg-background text-foreground transition-colors duration-300"
        >
            <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col items-center justify-center gap-3 px-4 py-4 sm:px-8 sm:py-3">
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

                        <div className="relative z-10 mt-10 max-w-md lg:mt-0">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-(--accent)">
                                One platform. Everything in sync.
                            </p>
                            <h1 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                                Welcome back to a more connected day.
                            </h1>
                            <p className="mt-4 max-w-sm text-sm leading-6 text-(--muted) sm:text-base">
                                Your plans, your people, and all the moving
                                parts of everyday life—together in one place.
                            </p>
                        </div>

                        <p className="relative z-10 mt-8 hidden text-xs text-(--muted) lg:block">
                            © SARTHI
                        </p>
                    </aside>

                    <div className="flex items-center justify-center px-5 py-5 sm:px-8 sm:py-6 lg:px-8 lg:py-5">
                        <div className="w-full max-w-md">
                            <p className="text-sm font-medium text-(--accent)">
                                Your space is waiting
                            </p>
                            <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                                Sign in
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-(--muted)">
                                Enter your email and password to continue.
                            </p>

                            <form
                                onSubmit={handleSubmit}
                                className="mt-4 grid grid-cols-1 gap-y-3 md:grid-cols-2 md:gap-x-4"
                            >
                                <FormField
                                    label="Username"
                                    htmlFor="username"
                                    className="min-w-0"
                                >
                                    <Input
                                        id="username"
                                        name="username"
                                        type="text"
                                        autoComplete="username"
                                        placeholder="Enter your username"
                                        required
                                        className="w-full min-w-0 px-3 py-2.5"
                                    />
                                </FormField>

                                <FormField
                                    label="Email address"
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
                                    label="Mobile Number"
                                    htmlFor="mobile"
                                    className="min-w-0"
                                >
                                    <Input
                                        id="mobile"
                                        name="mobile"
                                        type="tel"
                                        autoComplete="tel"
                                        placeholder="Enter your mobile number"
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
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        required
                                        className="w-full min-w-0 px-3 py-2.5"
                                    />
                                </FormField>

                                <Button
                                    type="submit"
                                    className="md:col-span-2 inline-flex w-full items-center justify-center rounded-xl bg-(--accent) px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                                >
                                    Sign in
                                </Button>

                                {notice && (
                                    <p
                                        aria-live="polite"
                                        className="md:col-span-2 text-center text-sm text-(--muted)"
                                    >
                                        {notice}
                                    </p>
                                )}
                            </form>

                            <p className="mt-3 text-center text-sm text-(--muted)">
                                New to SARTHI?{" "}
                                <Link
                                    href="/register"
                                    className="font-semibold text-(--accent) underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                                >
                                    Create an account
                                </Link>
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
