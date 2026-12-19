"use client";

import { useId, useState } from "react";

function startOfMonth(date: Date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

function toDateInputValue(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function isSameDate(first: Date | undefined, second: Date) {
    return (
        first?.getFullYear() === second.getFullYear() &&
        first?.getMonth() === second.getMonth() &&
        first?.getDate() === second.getDate()
    );
}

export function useCalendar(
    value?: Date | null,
    defaultValue?: Date,
    onChange?: (date: Date | null) => void,
) {
    const [internalValue, setInternalValue] = useState<Date | undefined>(defaultValue);
    const selectedDate = value !== undefined ? value ?? undefined : internalValue;
    const [calendarState, setCalendarState] = useState(() => ({
        visibleMonth: startOfMonth(selectedDate ?? new Date()),
        previousValue: value,
    }));
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const datePickerId = useId();

    if (value !== calendarState.previousValue) {
        setCalendarState({
            visibleMonth: value ? startOfMonth(value) : calendarState.visibleMonth,
            previousValue: value,
        });
    }

    const visibleMonth = calendarState.visibleMonth;
    const today = new Date();
    const firstOfMonth = startOfMonth(visibleMonth);
    const gridStart = new Date(firstOfMonth.getFullYear(), firstOfMonth.getMonth(), 1 - firstOfMonth.getDay());
    const days = Array.from({ length: 42 }, (_, index) => {
        const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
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
        setCalendarState((current) => ({ ...current, visibleMonth: startOfMonth(date) }));
        onChange?.(date);
    }
    function clearDate() {
        if (value === undefined) setInternalValue(undefined);
        onChange?.(null);
    }
    function changeMonth(offset: number) {
        setCalendarState((current) => ({
            ...current,
            visibleMonth: new Date(current.visibleMonth.getFullYear(), current.visibleMonth.getMonth() + offset, 1),
        }));
    }
    function changeVisibleMonth(month: number) {
        setCalendarState((current) => ({
            ...current,
            visibleMonth: new Date(current.visibleMonth.getFullYear(), month, 1),
        }));
    }
    function changeVisibleYear(year: number) {
        setCalendarState((current) => ({
            ...current,
            visibleMonth: new Date(year, current.visibleMonth.getMonth(), 1),
        }));
    }
    function toggleDatePicker() {
        setIsDatePickerOpen((current) => !current);
    }
    function selectToday() {
        selectDate(new Date());
    }

    return {
        datePickerId,
        monthSelectId: `${datePickerId}-month`,
        yearSelectId: `${datePickerId}-year`,
        isDatePickerOpen,
        selectedDate,
        visibleMonth,
        days,
        selectDate,
        clearDate,
        changeMonth,
        changeVisibleMonth,
        changeVisibleYear,
        toggleDatePicker,
        selectToday,
    };
}
