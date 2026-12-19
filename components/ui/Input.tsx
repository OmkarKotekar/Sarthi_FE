'use client';

import { useEffect, useId, useRef, useState } from "react";
import { Calendar } from "./Calender";

export interface InputProps {
    placeholder: string;
    type: string;
    className?: string;
    id?: string;
    name?: string;
    autoComplete?: string;
    required?: boolean;
};

const fieldClassName =
    "w-full rounded-xl border border-(--border) bg-(--surface) px-3.5 py-2.5 text-sm text-foreground placeholder:text-(--muted) outline-none transition focus-visible:border-(--accent) focus-visible:ring-2 focus-visible:ring-(--accent)";

function formatDateInput(date: Date) {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    return `${day}/${month}/${date.getFullYear()}`;
}

function parseDateInput(value: string) {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    if (!match) return undefined;

    const [, day, month, year] = match.map(Number);
    const date = new Date(year, month - 1, day);
    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return undefined;
    }

    return date;
}

export function Input({
    placeholder,
    type,
    className,
    id,
    name,
    autoComplete,
    required,
}: InputProps) {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [dateValue, setDateValue] = useState("");
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const dateInputContainerRef = useRef<HTMLDivElement>(null);
    const calendarId = useId();

    useEffect(() => {
        if (!isCalendarOpen) return;

        function handlePointerDown(event: PointerEvent) {
            if (
                event.target instanceof Node &&
                !dateInputContainerRef.current?.contains(event.target)
            ) {
                setIsCalendarOpen(false);
            }
        }

        document.addEventListener("pointerdown", handlePointerDown);
        return () =>
            document.removeEventListener("pointerdown", handlePointerDown);
    }, [isCalendarOpen]);

    if (type === "text") {
        return (
            <input
                id={id}
                name={name}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                required={required}
                className={className || fieldClassName}
            />
        );
    }

    if (type === "password") {
        return (
            <div className="relative w-fit">
                <input
                    id={id}
                    name={name}
                    type={isPasswordVisible ? "text" : "password"}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    required={required}
                    className={`${className || fieldClassName} pr-10`}
                />
                <button
                    type="button"
                    onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                    aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                    aria-pressed={isPasswordVisible}
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-(--muted) hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-5 w-5"
                    >
                        {isPasswordVisible ? (
                            <>
                                <path d="M3 3l18 18" />
                                <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                                <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 9 4.5 10 7-.4 1.1-1.2 2.2-2.2 3.2" />
                                <path d="M6.2 6.2C3.9 7.6 2.5 9.7 2 12c1 2.5 5 7 10 7 1.1 0 2.1-.2 3.1-.6" />
                            </>
                        ) : (
                            <>
                                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                                <circle cx="12" cy="12" r="3" />
                            </>
                        )}
                    </svg>
                </button>
            </div>
        );
    }

    if (type === "email") {
        return (
            <input
                id={id}
                name={name}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                required={required}
                className={className || fieldClassName}
            />
        );
    }

    if (type === "tel") {
        return (
            <input
                id={id}
                name={name}
                type={type}
                inputMode="tel"
                placeholder={placeholder}
                autoComplete={autoComplete}
                required={required}
                pattern="[0-9+() -]*"
                onChange={(event) => {
                    event.currentTarget.value = event.currentTarget.value.replace(
                        /[^0-9+() -]/g,
                        "",
                    );
                }}
                className={className || fieldClassName}
            />
        );
    }

    if (type === "number") {
        return (
            <input
                id={id}
                name={name}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                required={required}
                onWheel={(event) => event.currentTarget.blur()}
                className={`${className || fieldClassName} [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
            />
        );
    }

    if (type === "date") {
        const formatDate = (value: string) => {
            const digits = value.replace(/\D/g, "").slice(0, 8);

            if (digits.length <= 2) return digits;
            if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
            return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
        };

        return (
            <div
                ref={dateInputContainerRef}
                className="relative inline-block w-fit"
                onKeyDown={(event) => {
                    if (event.key === "Escape") setIsCalendarOpen(false);
                }}
            >
                <input
                    id={id}
                    name={name}
                    type="text"
                    inputMode="numeric"
                    value={dateValue}
                    onFocus={() => setIsCalendarOpen(true)}
                    onChange={(event) =>
                        setDateValue(formatDate(event.target.value))
                    }
                    maxLength={10}
                    pattern="\d{2}/\d{2}/\d{4}"
                    placeholder="dd/mm/yyyy"
                    autoComplete={autoComplete}
                    required={required}
                    aria-label={placeholder}
                    aria-haspopup="dialog"
                    aria-controls={calendarId}
                    className={`${className || `min-w-52 ${fieldClassName}`} pr-12`}
                />
                <button
                    type="button"
                    aria-label="Toggle calendar"
                    aria-expanded={isCalendarOpen}
                    aria-controls={calendarId}
                    onClick={() =>
                        setIsCalendarOpen((isOpen) => !isOpen)
                    }
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 transition-colors hover:text-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        className="h-5 w-5"
                    >
                        <rect
                            x="3"
                            y="4.5"
                            width="14"
                            height="12"
                            rx="2"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        />
                        <path
                            d="M6.5 3v3M13.5 3v3M3 8h14"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeWidth="1.5"
                        />
                    </svg>
                </button>
                {isCalendarOpen && (
                    <div
                        id={calendarId}
                        role="dialog"
                        aria-label="Choose a date"
                        className="absolute left-0 top-full z-50 mt-2 w-80 max-w-[calc(100vw-2rem)]"
                    >
                        <Calendar
                            value={parseDateInput(dateValue) ?? null}
                            onChange={(date) => {
                                setDateValue(
                                    date ? formatDateInput(date) : "",
                                );
                                setIsCalendarOpen(false);
                            }}
                            showDatePicker={false}
                        />
                    </div>
                )}
            </div>
        );
    }

    // return (
    //     <input
    //         type={type}
    //         placeholder={placeholder}
    //         className={className || "border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"}
    //     />
    // );
}