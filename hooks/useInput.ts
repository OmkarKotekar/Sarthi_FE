"use client";

import { useEffect, useId, useRef, useState } from "react";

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
    ) return undefined;
    return date;
}

export function useInput() {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [dateValue, setDateValue] = useState("");
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const dateInputContainerRef = useRef<HTMLDivElement>(null);
    const calendarId = useId();

    useEffect(() => {
        if (!isCalendarOpen) return;
        function handlePointerDown(event: PointerEvent) {
            if (event.target instanceof Node && !dateInputContainerRef.current?.contains(event.target)) {
                setIsCalendarOpen(false);
            }
        }
        document.addEventListener("pointerdown", handlePointerDown);
        return () => document.removeEventListener("pointerdown", handlePointerDown);
    }, [isCalendarOpen]);

    function togglePasswordVisibility() {
        setIsPasswordVisible((current) => !current);
    }

    function handleDateChange(value: string) {
        const digits = value.replace(/\D/g, "").slice(0, 8);
        if (digits.length <= 2) setDateValue(digits);
        else if (digits.length <= 4) setDateValue(`${digits.slice(0, 2)}/${digits.slice(2)}`);
        else setDateValue(`${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`);
    }

    function openCalendar() {
        setIsCalendarOpen(true);
    }

    function closeCalendar() {
        setIsCalendarOpen(false);
    }

    function toggleCalendar() {
        setIsCalendarOpen((current) => !current);
    }

    function selectDate(date: Date | null) {
        setDateValue(date ? formatDateInput(date) : "");
        setIsCalendarOpen(false);
    }

    const parsedDate = parseDateInput(dateValue);

    return {
        isPasswordVisible,
        dateValue,
        isCalendarOpen,
        dateInputContainerRef,
        calendarId,
        parsedDate,
        togglePasswordVisibility,
        handleDateChange,
        toggleCalendar,
        selectDate,
        openCalendar,
        closeCalendar,
    };
}
