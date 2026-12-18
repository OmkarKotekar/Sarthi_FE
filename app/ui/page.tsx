"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Calendar } from "@/components/ui/Calender";
import { Input } from "@/components/ui/Input";
import { ComponentLibraryShowcase } from "./ComponentLibraryShowcase";

const buttonCode = `import { Button } from "@/components/ui/Button";

<Button onClick={handleSave}>Save changes</Button>

<Button
  onClick={handleCancel}
  className="rounded-full border border-(--border) px-5 py-2.5 text-sm font-medium hover:bg-(--surface-elevated)"
>
  Cancel
</Button>`;

const inputCode = `import { Input } from "@/components/ui/Input";

<Input type="text" placeholder="Full name" />
<Input type="email" placeholder="Email address" />
<Input type="password" placeholder="Password" />
<Input type="tel" placeholder="+91 98765 43210" />
<Input type="number" placeholder="Quantity" />
<Input type="date" placeholder="Date of birth" />`;

const calendarCode = `import { useState } from "react";
import { Calendar } from "@/components/ui/Calender";

export function DatePicker() {
  const [date, setDate] = useState<Date | null>(null);

  return <Calendar value={date} onChange={setDate} />;
}`;

const formCode = `import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function ProfileDetails() {
  const saveProfile = () => {
    // Save the profile details.
  };

  return (
    <div className="space-y-4">
      <Input type="text" placeholder="Full name" />
      <Input type="email" placeholder="Email address" />
      <Input type="tel" placeholder="Phone number" />
      <Input type="date" placeholder="Date of birth" />
      <Button onClick={saveProfile}>Save profile</Button>
    </div>
  );
}`;

function CodeExample({ title, code }: { title: string; code: string }) {
    const [copyMessage, setCopyMessage] = useState("");

    async function copyCode() {
        try {
            await navigator.clipboard.writeText(code);
            setCopyMessage("Copied");
        } catch {
            setCopyMessage("Could not copy code");
        }
    }

    return (
        <div className="overflow-hidden rounded-3xl border border-(--border) bg-[#171c19] text-[#f3f1e9]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <p className="text-xs font-medium text-white/65">{title}</p>
                <div className="flex items-center gap-3">
                    <span
                        aria-live="polite"
                        className="text-xs text-white/60"
                    >
                        {copyMessage}
                    </span>
                    <button
                        type="button"
                        onClick={copyCode}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                    >
                        Copy
                    </button>
                </div>
            </div>
            <pre className="overflow-x-auto p-5 text-[12px] leading-6 sm:text-[13px]">
                <code>{code}</code>
            </pre>
        </div>
    );
}

function SectionHeading({
    number,
    title,
    description,
}: {
    number: string;
    title: string;
    description: string;
}) {
    return (
        <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--accent)">
                {number} / Components
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
                {title}
            </h2>
            <p className="mt-3 leading-7 text-(--muted)">{description}</p>
        </div>
    );
}

export default function UiDocumentationPage() {
    const [buttonMessage, setButtonMessage] = useState("");
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [theme, setTheme] = useState<"light" | "dark">("light");

    return (
        <div
            data-ui-theme={theme}
            className="ui-theme min-h-screen bg-background text-foreground transition-colors duration-300"
        >
            <header className="sticky top-0 z-20 border-b border-(--border) bg-(--background)/90 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
                    >
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-(--accent) text-sm font-semibold text-background">
                            S
                        </span>
                        <span className="text-sm font-semibold tracking-wide">
                            SARTHI{" "}
                            <span className="font-normal text-(--muted)">
                                UI
                            </span>
                        </span>
                    </Link>
                    <nav
                        aria-label="Component documentation"
                        className="hidden items-center gap-6 text-sm text-(--muted) sm:flex"
                    >
                        <a className="transition-colors hover:text-foreground" href="#button">
                            Button
                        </a>
                        <a className="transition-colors hover:text-foreground" href="#input">
                            Input
                        </a>
                        <a className="transition-colors hover:text-foreground" href="#calendar">
                            Calendar
                        </a>
                        <a className="transition-colors hover:text-foreground" href="#library">
                            Library
                        </a>
                    </nav>
                    <div className="flex items-center gap-3">
                        <span className="hidden rounded-full border border-(--border) px-3 py-1 text-xs text-(--muted) sm:inline-flex">
                            Component guide
                        </span>
                        <div
                            aria-label="Color theme"
                            className="flex items-center rounded-full border border-(--border) bg-(--surface) p-1"
                            role="group"
                        >
                            <button
                                type="button"
                                aria-pressed={theme === "light"}
                                onClick={() => setTheme("light")}
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) ${
                                    theme === "light"
                                        ? "bg-(--surface-elevated) text-foreground"
                                        : "text-(--muted) hover:text-foreground"
                                }`}
                            >
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    className="h-4 w-4"
                                >
                                    <circle
                                        cx="10"
                                        cy="10"
                                        r="3.5"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    />
                                    <path
                                        d="M10 2v1.5m0 13V18m8-8h-1.5M3.5 10H2m13.66-5.66-1.06 1.06M5.4 14.6l-1.06 1.06m11.32 0-1.06-1.06M5.4 5.4 4.34 4.34"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeWidth="1.5"
                                    />
                                </svg>
                                Light
                            </button>
                            <button
                                type="button"
                                aria-pressed={theme === "dark"}
                                onClick={() => setTheme("dark")}
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) ${
                                    theme === "dark"
                                        ? "bg-(--surface-elevated) text-foreground"
                                        : "text-(--muted) hover:text-foreground"
                                }`}
                            >
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    className="h-4 w-4"
                                >
                                    <path
                                        d="M16.2 12.4A7 7 0 0 1 7.6 3.8 7 7 0 1 0 16.2 12.4Z"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.5"
                                    />
                                </svg>
                                Dark
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
                <section className="mb-14 max-w-3xl">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3.5 py-2 text-xs font-medium text-(--muted)">
                        <span className="h-2 w-2 rounded-full bg-(--accent)" />
                        SARTHI design system
                    </div>
                    <h1 className="text-4xl font-medium tracking-[-0.05em] sm:text-6xl">
                        UI components,
                        <br />
                        <span className="font-serif font-normal italic text-(--accent)">
                            made practical.
                        </span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-7 text-(--muted) sm:text-lg sm:leading-8">
                        Explore the shared building blocks, try them out, and
                        copy concise examples for your own screens.
                    </p>
                </section>

                <div className="grid gap-12 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-16">
                    <aside className="hidden lg:block">
                        <nav
                            aria-label="On this page"
                            className="sticky top-24 space-y-1"
                        >
                            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-(--muted)">
                                On this page
                            </p>
                            <a
                                href="#button"
                                className="block rounded-xl px-3 py-2.5 text-sm text-(--muted) transition-colors hover:bg-(--surface-elevated) hover:text-foreground"
                            >
                                Button
                            </a>
                            <a
                                href="#input"
                                className="block rounded-xl px-3 py-2.5 text-sm text-(--muted) transition-colors hover:bg-(--surface-elevated) hover:text-foreground"
                            >
                                Input
                            </a>
                            <a
                                href="#calendar"
                                className="block rounded-xl px-3 py-2.5 text-sm text-(--muted) transition-colors hover:bg-(--surface-elevated) hover:text-foreground"
                            >
                                Calendar
                            </a>
                            <a
                                href="#recipe"
                                className="block rounded-xl px-3 py-2.5 text-sm text-(--muted) transition-colors hover:bg-(--surface-elevated) hover:text-foreground"
                            >
                                Form example
                            </a>
                            <a
                                href="#library"
                                className="block rounded-xl px-3 py-2.5 text-sm text-(--muted) transition-colors hover:bg-(--surface-elevated) hover:text-foreground"
                            >
                                Component library
                            </a>
                        </nav>
                    </aside>

                    <div className="min-w-0 space-y-20">
                        <section id="button" className="scroll-mt-24">
                            <SectionHeading
                                number="01"
                                title="Button"
                                description="Use a Button to trigger a focused action. Pass a click handler and its label as children; use className to apply a complete custom style."
                            />
                            <div className="mt-7 grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
                                <div className="rounded-3xl border border-(--border) bg-(--surface) p-5 sm:p-7">
                                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-(--muted)">
                                        Live example
                                    </p>
                                    <div className="mt-8 flex flex-wrap items-center gap-3">
                                        <Button
                                            onClick={() =>
                                                setButtonMessage(
                                                    "Your changes are saved.",
                                                )
                                            }
                                            className="rounded-full bg-(--accent) px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                                        >
                                            Save changes
                                        </Button>
                                        <Button
                                            onClick={() =>
                                                setButtonMessage(
                                                    "The action was cancelled.",
                                                )
                                            }
                                            className="rounded-full border border-(--border) px-5 py-2.5 text-sm font-medium transition-colors hover:bg-(--surface-elevated) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                    <p
                                        aria-live="polite"
                                        className="mt-5 min-h-5 text-sm text-(--muted)"
                                    >
                                        {buttonMessage}
                                    </p>
                                    <div className="mt-6 border-t border-(--border) pt-5">
                                        <p className="text-xs font-medium uppercase tracking-[0.14em] text-(--muted)">
                                            Props
                                        </p>
                                        <p className="mt-3 text-sm leading-6 text-(--muted)">
                                            <code className="rounded bg-(--surface-elevated) px-1.5 py-1 text-foreground">
                                                children
                                            </code>{" "}
                                            and{" "}
                                            <code className="rounded bg-(--surface-elevated) px-1.5 py-1 text-foreground">
                                                onClick
                                            </code>{" "}
                                            are required.{" "}
                                            <code className="rounded bg-(--surface-elevated) px-1.5 py-1 text-foreground">
                                                className
                                            </code>{" "}
                                            is optional and replaces the default
                                            styling.
                                        </p>
                                    </div>
                                </div>
                                <CodeExample title="Button usage" code={buttonCode} />
                            </div>
                        </section>

                        <section id="input" className="scroll-mt-24">
                            <SectionHeading
                                number="02"
                                title="Input"
                                description="Choose a supported input type for common form fields. Passwords include a visibility toggle, and date fields open the calendar picker."
                            />
                            <div className="mt-7 grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
                                <div className="rounded-3xl border border-(--border) bg-(--surface) p-5 sm:p-7">
                                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-(--muted)">
                                        Live examples
                                    </p>
                                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                        <label className="space-y-2 text-sm font-medium">
                                            <span>Text</span>
                                            <Input
                                                type="text"
                                                placeholder="Full name"
                                                className="w-full rounded-xl border border-(--border) bg-(--background) px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-(--accent)"
                                            />
                                        </label>
                                        <label className="space-y-2 text-sm font-medium">
                                            <span>Email</span>
                                            <Input
                                                type="email"
                                                placeholder="you@example.com"
                                                className="w-full rounded-xl border border-(--border) bg-(--background) px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-(--accent)"
                                            />
                                        </label>
                                        <label className="space-y-2 text-sm font-medium sm:col-span-2">
                                            <span>Password</span>
                                            <Input
                                                type="password"
                                                placeholder="Enter password"
                                                className="w-full rounded-xl border border-(--border) bg-(--background) px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-(--accent)"
                                            />
                                        </label>
                                        <label className="space-y-2 text-sm font-medium sm:col-span-2">
                                            <span>Phone number</span>
                                            <Input
                                                type="tel"
                                                placeholder="+91 98765 43210"
                                                className="w-full rounded-xl border border-(--border) bg-(--background) px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-(--accent)"
                                            />
                                        </label>
                                        <label className="space-y-2 text-sm font-medium">
                                            <span>Quantity</span>
                                            <Input
                                                type="number"
                                                placeholder="3"
                                                className="w-full rounded-xl border border-(--border) bg-(--background) px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-(--accent)"
                                            />
                                        </label>
                                        <label className="space-y-2 text-sm font-medium sm:col-span-2">
                                            <span>Date of birth</span>
                                            <Input
                                                type="date"
                                                placeholder="Date of birth"
                                                className="w-full rounded-xl border border-(--border) bg-(--background) px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-(--accent)"
                                            />
                                        </label>
                                    </div>
                                    <p className="mt-5 text-xs leading-5 text-(--muted)">
                                        Supported types: text, email, password,
                                        tel, number, and date. Use tel for phone
                                        numbers; date input uses dd/mm/yyyy.
                                    </p>
                                </div>
                                <CodeExample title="Input types" code={inputCode} />
                            </div>
                        </section>

                        <section id="calendar" className="scroll-mt-24">
                            <SectionHeading
                                number="03"
                                title="Calendar"
                                description="Use the calendar on its own or as a date picker. It supports month and year navigation, direct date selection, and an optional quick date input."
                            />
                            <div className="mt-7 grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
                                <div className="rounded-3xl border border-(--border) bg-(--surface) p-5 sm:p-7">
                                    <p className="mb-5 text-xs font-medium uppercase tracking-[0.14em] text-(--muted)">
                                        Live example
                                    </p>
                                    <Suspense
                                        fallback={
                                            <div
                                                aria-busy="true"
                                                className="flex min-h-[31rem] items-center justify-center rounded-3xl border border-(--border) text-sm text-(--muted)"
                                            >
                                                Loading calendar...
                                            </div>
                                        }
                                    >
                                        <Calendar
                                            value={selectedDate}
                                            onChange={setSelectedDate}
                                        />
                                    </Suspense>
                                    <div className="mt-5 border-t border-(--border) pt-4">
                                        <p className="text-xs font-medium uppercase tracking-[0.14em] text-(--muted)">
                                            Selected value
                                        </p>
                                        <p className="mt-2 text-sm">
                                            {selectedDate
                                                ? selectedDate.toLocaleDateString()
                                                : "No date selected"}
                                        </p>
                                    </div>
                                </div>
                                <CodeExample title="Controlled calendar" code={calendarCode} />
                            </div>
                        </section>

                        <section id="recipe" className="scroll-mt-24">
                            <SectionHeading
                                number="04"
                                title="Put them together"
                                description="A small profile details panel combines the text, email, and date inputs with a primary action."
                            />
                            <div className="mt-7 grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
                                <div className="rounded-3xl border border-(--border) bg-(--surface) p-5 sm:p-7">
                                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-(--muted)">
                                        Profile details
                                    </p>
                                    <div className="mt-5 space-y-4">
                                        <Input
                                            type="text"
                                            placeholder="Full name"
                                            className="w-full rounded-xl border border-(--border) bg-(--background) px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-(--accent)"
                                        />
                                        <Input
                                            type="email"
                                            placeholder="Email address"
                                            className="w-full rounded-xl border border-(--border) bg-(--background) px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-(--accent)"
                                        />
                                        <Input
                                            type="tel"
                                            placeholder="Phone number"
                                            className="w-full rounded-xl border border-(--border) bg-(--background) px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-(--accent)"
                                        />
                                        <Input
                                            type="date"
                                            placeholder="Date of birth"
                                            className="w-full rounded-xl border border-(--border) bg-(--background) px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-(--accent)"
                                        />
                                        <Button
                                            onClick={() =>
                                                setButtonMessage(
                                                    "Profile details saved.",
                                                )
                                            }
                                            className="rounded-full bg-(--accent) px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                                        >
                                            Save profile
                                        </Button>
                                    </div>
                                    <p
                                        aria-live="polite"
                                        className="mt-4 min-h-5 text-sm text-(--muted)"
                                    >
                                        {buttonMessage}
                                    </p>
                                </div>
                                <CodeExample title="Profile form recipe" code={formCode} />
                            </div>
                        </section>

                        <ComponentLibraryShowcase />

                        <footer className="border-t border-(--border) pt-7 text-sm text-(--muted)">
                            <p>
                                Built from the shared components in{" "}
                                <code className="rounded bg-(--surface-elevated) px-1.5 py-1 text-foreground">
                                    components/ui
                                </code>
                                .
                            </p>
                        </footer>
                    </div>
                </div>
            </main>
        </div>
    );
}
