"use client";

import { useId, useState } from "react";

export interface CalendarProps {
    value?: Date | null;
    defaultValue?: Date;
    onChange?: (date: Date | null) => void;
    showDatePicker?: boolean;
    className?: string;
}

const monthNameFormatter = new Intl.DateTimeFormat(undefined, {
    month: "long",
});

const fullDateFormatter = new Intl.DateTimeFormat(undefined, {
    dateStyle: "full",
});

const selectedDateFormatter = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
});

const weekdayFormatter = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
});

const weekdays = Array.from({ length: 7 }, (_, index) =>
    weekdayFormatter.format(new Date(2024, 0, index + 7)),
);

const monthNames = Array.from({ length: 12 }, (_, month) =>
    monthNameFormatter.format(new Date(2024, month, 1)),
);

function startOfMonth(date: Date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

function toDateInputValue(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function fromDateInputValue(value: string) {
    const [year, month, day] = value.split("-").map(Number);
    if (!year || !month || !day) return undefined;
    return new Date(year, month - 1, day);
}

function isSameDate(first: Date | undefined, second: Date) {
    return (
        first?.getFullYear() === second.getFullYear() &&
        first?.getMonth() === second.getMonth() &&
        first?.getDate() === second.getDate()
    );
}

function ChevronIcon({ direction }: { direction: "previous" | "next" }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4"
        >
            <path
                d={
                    direction === "previous"
                        ? "m12.5 4.5-5.5 5.5 5.5 5.5"
                        : "m7.5 4.5 5.5 5.5-5.5 5.5"
                }
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
            />
        </svg>
    );
}

export function Calendar({
    value,
    defaultValue,
    onChange,
    showDatePicker = true,
    className = "",
}: CalendarProps) {
    const [internalValue, setInternalValue] = useState<Date | undefined>(
        defaultValue,
    );
    const selectedDate =
        value !== undefined ? value ?? undefined : internalValue;
    const [calendarState, setCalendarState] = useState(() => ({
        visibleMonth: startOfMonth(selectedDate ?? new Date()),
        previousValue: value,
    }));
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const datePickerId = useId();
    const monthSelectId = `${datePickerId}-month`;
    const yearSelectId = `${datePickerId}-year`;

    if (value !== calendarState.previousValue) {
        setCalendarState({
            visibleMonth: value
                ? startOfMonth(value)
                : calendarState.visibleMonth,
            previousValue: value,
        });
    }

    const { visibleMonth } = calendarState;

    const today = new Date();
    const firstOfMonth = startOfMonth(visibleMonth);
    const gridStart = new Date(
        firstOfMonth.getFullYear(),
        firstOfMonth.getMonth(),
        1 - firstOfMonth.getDay(),
    );
    const days = Array.from({ length: 42 }, (_, index) => {
        const date = new Date(
            gridStart.getFullYear(),
            gridStart.getMonth(),
            gridStart.getDate() + index,
        );
        return {
            date,
            key: toDateInputValue(date),
            isCurrentMonth: date.getMonth() === visibleMonth.getMonth(),
            isSelected: isSameDate(selectedDate, date),
            isToday: isSameDate(today, date),
        };
    });

    function selectDate(date: Date) {
        if (value === undefined) setInternalValue(date);
        setCalendarState((current) => ({
            ...current,
            visibleMonth: startOfMonth(date),
        }));
        onChange?.(date);
    }

    function clearDate() {
        if (value === undefined) setInternalValue(undefined);
        onChange?.(null);
    }

    function changeMonth(offset: number) {
        setCalendarState((current) => ({
            ...current,
            visibleMonth: new Date(
                current.visibleMonth.getFullYear(),
                current.visibleMonth.getMonth() + offset,
                1,
            ),
        }));
    }

    function changeVisibleMonth(month: number) {
        setCalendarState((current) => ({
            ...current,
            visibleMonth: new Date(
                current.visibleMonth.getFullYear(),
                month,
                1,
            ),
        }));
    }

    function changeVisibleYear(year: number) {
        setCalendarState((current) => ({
            ...current,
            visibleMonth: new Date(
                year,
                current.visibleMonth.getMonth(),
                1,
            ),
        }));
    }

    function selectToday() {
        selectDate(new Date());
    }

    return (
        <section
            aria-label="Calendar"
            className={`w-full max-w-md rounded-3xl border border-(--border) bg-(--surface) p-5 text-foreground shadow-sm sm:p-6 ${className}`}
        >
            <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-(--muted)">
                    Calendar
                </p>
                <div className="flex items-center gap-1">
                    {showDatePicker && (
                        <button
                            type="button"
                            aria-label={
                                isDatePickerOpen
                                    ? "Close date picker"
                                    : "Open date picker"
                            }
                            aria-expanded={isDatePickerOpen}
                            onClick={() =>
                                setIsDatePickerOpen((isOpen) => !isOpen)
                            }
                            className="mr-1 inline-flex h-9 w-9 items-center justify-center rounded-full text-(--muted) transition-colors hover:bg-(--surface-elevated) hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                fill="none"
                                className="h-4 w-4"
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
                    )}
                    <button
                        type="button"
                        aria-label="Previous month"
                        onClick={() => changeMonth(-1)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-(--muted) transition-colors hover:bg-(--surface-elevated) hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                    >
                        <ChevronIcon direction="previous" />
                    </button>
                    <button
                        type="button"
                        aria-label="Next month"
                        onClick={() => changeMonth(1)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-(--muted) transition-colors hover:bg-(--surface-elevated) hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                    >
                        <ChevronIcon direction="next" />
                    </button>
                </div>
            </div>

            <div className="mt-3 grid grid-cols-[1fr_6rem] gap-2">
                <label className="sr-only" htmlFor={monthSelectId}>
                    Select month
                </label>
                <select
                    id={monthSelectId}
                    aria-label="Select month"
                    value={visibleMonth.getMonth()}
                    onChange={(event) =>
                        changeVisibleMonth(Number(event.target.value))
                    }
                    className="min-w-0 rounded-xl border border-(--border) bg-(--surface) px-3 py-2 text-sm font-semibold text-foreground outline-none transition focus:border-(--accent)"
                >
                    {monthNames.map((month, index) => (
                        <option key={month} value={index}>
                            {month}
                        </option>
                    ))}
                </select>
                <label className="sr-only" htmlFor={yearSelectId}>
                    Select year
                </label>
                <select
                    id={yearSelectId}
                    aria-label="Select year"
                    value={visibleMonth.getFullYear()}
                    onChange={(event) =>
                        changeVisibleYear(Number(event.target.value))
                    }
                    className="rounded-xl border border-(--border) bg-(--surface) px-3 py-2 text-sm font-semibold text-foreground outline-none transition focus:border-(--accent)"
                >
                    {Array.from(
                        { length: 201 },
                        (_, index) => visibleMonth.getFullYear() - 100 + index,
                    ).map((year) => (
                        <option key={year} value={year}>
                            {year}
                        </option>
                    ))}
                </select>
            </div>

            {isDatePickerOpen && showDatePicker && (
                <div className="mt-4 rounded-2xl bg-(--surface-elevated) p-3">
                    <label
                        htmlFor={datePickerId}
                        className="mb-2 block text-xs font-medium text-(--muted)"
                    >
                        Jump to a date
                    </label>
                    <input
                        id={datePickerId}
                        type="date"
                        value={selectedDate ? toDateInputValue(selectedDate) : ""}
                        onChange={(event) => {
                            const date = fromDateInputValue(event.target.value);
                            if (date) {
                                selectDate(date);
                            } else {
                                clearDate();
                            }
                        }}
                        className="w-full rounded-xl border border-(--border) bg-(--surface) px-3 py-2 text-sm text-foreground outline-none transition focus:border-(--accent)"
                    />
                </div>
            )}

            <table className="mt-5 w-full table-fixed">
                <thead>
                    <tr>
                        {weekdays.map((weekday, index) => (
                            <th
                                key={`${weekday}-${index}`}
                                scope="col"
                                className="py-2 text-center text-xs font-medium text-(--muted)"
                            >
                                {weekday}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {Array.from({ length: 6 }, (_, weekIndex) => (
                        <tr key={weekIndex}>
                            {days
                                .slice(weekIndex * 7, weekIndex * 7 + 7)
                                .map(
                                    ({
                                        date,
                                        key,
                                        isCurrentMonth,
                                        isSelected,
                                        isToday,
                                    }) => (
                                        <td key={key} className="p-0.5">
                                            <button
                                                type="button"
                                                aria-label={fullDateFormatter.format(date)}
                                                aria-pressed={isSelected}
                                                onClick={() => selectDate(date)}
                                                className={`relative mx-auto flex aspect-square w-full max-w-11 items-center justify-center rounded-full text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) ${
                                                    isSelected
                                                        ? "bg-(--accent) font-semibold text-background"
                                                        : isCurrentMonth
                                                          ? "text-foreground hover:bg-(--surface-elevated)"
                                                          : "text-(--muted) opacity-50 hover:bg-(--surface-elevated) hover:opacity-100"
                                                }`}
                                            >
                                                {date.getDate()}
                                                {isToday && !isSelected && (
                                                    <span className="absolute bottom-1 h-1 w-1 rounded-full bg-(--accent)" />
                                                )}
                                            </button>
                                        </td>
                                    ),
                                )}
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="mt-5 border-t border-(--border) pt-4">
                <div className="flex items-center justify-between gap-2">
                    <p className="min-w-0 truncate text-sm text-(--muted)">
                        {selectedDate
                            ? selectedDateFormatter.format(selectedDate)
                            : "No date selected"}
                    </p>
                    <div className="flex shrink-0 items-center gap-1">
                        <button
                            type="button"
                            onClick={clearDate}
                            disabled={!selectedDate}
                            className="rounded-full px-3 py-1.5 text-sm font-medium text-(--muted) transition-colors hover:bg-(--surface-elevated) hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Clear
                        </button>
                        <button
                            type="button"
                            onClick={selectToday}
                            className="rounded-full px-3 py-1.5 text-sm font-medium text-(--accent) transition-colors hover:bg-(--surface-elevated) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                        >
                            Today
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
