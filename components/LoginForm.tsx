"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FormField } from "@/components/ui/forms";
import { Switch } from "@/components/ui/primitives";

export function LoginForm() {
    const [notice, setNotice] = useState("");
    const [theme, setTheme] = useState<"light" | "dark">("light");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setNotice("Sign-in is not connected yet. Please check back soon.");
    }

    return (
        <main
            data-ui-theme={theme}
            className="ui-theme min-h-dvh bg-background text-foreground transition-colors duration-300"
        >
            <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col items-center justify-center gap-3 px-4 py-4 sm:gap-4 sm:px-8 sm:py-5">
                <div className="flex w-full max-w-5xl justify-end">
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

                    <div className="flex items-center justify-center px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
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

                            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                                <FormField
                                    label="Email address"
                                    htmlFor="email"
                                >
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="you@example.com"
                                        required
                                        className="w-full px-4 py-3"
                                    />
                                </FormField>

                                <FormField
                                    label="Password"
                                    htmlFor="password"
                                >
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        required
                                        className="w-full px-4 py-3"
                                    />
                                </FormField>

                                <Button
                                    type="submit"
                                    className="inline-flex w-full items-center justify-center rounded-xl bg-(--accent) px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                                >
                                    Sign in
                                </Button>

                                {notice && (
                                    <p
                                        aria-live="polite"
                                        className="text-center text-sm text-(--muted)"
                                    >
                                        {notice}
                                    </p>
                                )}
                            </form>

                            <p className="mt-4 text-center text-sm text-(--muted)">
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
