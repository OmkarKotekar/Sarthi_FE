"use client";

import {
    useId,
    useState,
    type ChangeEvent,
    type HTMLAttributes,
    type InputHTMLAttributes,
    type KeyboardEvent,
    type ReactNode,
} from "react";
import { Label } from "./primitives";

export interface FormFieldProps {
    label: string;
    htmlFor: string;
    hint?: string;
    error?: string;
    children: ReactNode;
    className?: string;
}

export function FormField({
    label,
    htmlFor,
    hint,
    error,
    children,
    className = "",
}: FormFieldProps) {
    return (
        <div className={`space-y-2 ${className}`}>
            <Label htmlFor={htmlFor}>{label}</Label>
            {children}
            {error ? (
                <p className="text-sm text-rose-700" role="alert">
                    {error}
                </p>
            ) : hint ? (
                <p className="text-sm text-(--muted)">{hint}</p>
            ) : null}
        </div>
    );
}

export type SearchInputProps = Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type"
>;

export function SearchInput({
    className = "",
    ...props
}: SearchInputProps) {
    return (
        <label className="relative block">
            <span className="sr-only">{props["aria-label"] ?? "Search"}</span>
            <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-(--muted)"
            >
                <circle
                    cx="8.5"
                    cy="8.5"
                    r="5.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
                <path
                    d="m13 13 4 4"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.5"
                />
            </svg>
            <input
                type="search"
                className={`w-full rounded-xl border border-(--border) bg-(--surface) py-2.5 pl-10 pr-3.5 text-sm text-foreground outline-none placeholder:text-(--muted) focus-visible:border-(--accent) focus-visible:ring-2 focus-visible:ring-(--accent) ${className}`}
                {...props}
            />
        </label>
    );
}

export type PasswordInputProps = Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type"
>;

export function PasswordInput({
    className = "",
    ...props
}: PasswordInputProps) {
    const [visible, setVisible] = useState(false);

    return (
        <div className="relative">
            <input
                type={visible ? "text" : "password"}
                className={`w-full rounded-xl border border-(--border) bg-(--surface) px-3.5 py-2.5 pr-12 text-sm text-foreground outline-none placeholder:text-(--muted) focus-visible:border-(--accent) focus-visible:ring-2 focus-visible:ring-(--accent) ${className}`}
                {...props}
            />
            <button
                type="button"
                aria-label={visible ? "Hide password" : "Show password"}
                aria-pressed={visible}
                onClick={() => setVisible((current) => !current)}
                className="absolute inset-y-0 right-0 inline-flex items-center px-3 text-(--muted) hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
            >
                {visible ? "Hide" : "Show"}
            </button>
        </div>
    );
}

export interface DatePickerProps {
    value: Date | null;
    onChange: (value: Date | null) => void;
    id?: string;
    disabled?: boolean;
    className?: string;
}

function toDateInputValue(value: Date | null) {
    if (!value) return "";
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function fromDateInputValue(value: string) {
    if (!value) return null;
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return null;
    }
    return date;
}

export function DatePicker({
    value,
    onChange,
    id,
    disabled = false,
    className = "",
}: DatePickerProps) {
    const generatedId = useId();

    return (
        <input
            id={id ?? generatedId}
            type="date"
            value={toDateInputValue(value)}
            disabled={disabled}
            onChange={(event) => onChange(fromDateInputValue(event.target.value))}
            className={`w-full rounded-xl border border-(--border) bg-(--surface) px-3.5 py-2.5 text-sm text-foreground outline-none focus-visible:border-(--accent) focus-visible:ring-2 focus-visible:ring-(--accent) disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
        />
    );
}

export interface FileUploadProps {
    onFilesSelected?: (files: File[]) => void;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    className?: string;
}

export function FileUpload({
    onFilesSelected,
    accept,
    multiple = false,
    disabled = false,
    className = "",
}: FileUploadProps) {
    const inputId = useId();
    const [fileNames, setFileNames] = useState<string[]>([]);
    const [isDragging, setIsDragging] = useState(false);

    function selectFiles(files: FileList | null) {
        const selectedFiles = Array.from(files ?? []);
        setFileNames(selectedFiles.map((file) => file.name));
        onFilesSelected?.(selectedFiles);
    }

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        selectFiles(event.target.files);
    }

    return (
        <div className={className}>
            <label
                htmlFor={inputId}
                onDragOver={(event) => {
                    if (!disabled) {
                        event.preventDefault();
                        setIsDragging(true);
                    }
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(event) => {
                    event.preventDefault();
                    setIsDragging(false);
                    if (!disabled) selectFiles(event.dataTransfer.files);
                }}
                className={`flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-5 py-6 text-center transition-colors ${
                    isDragging
                        ? "border-(--accent) bg-(--surface-elevated)"
                        : "border-(--border) hover:bg-(--surface-elevated)"
                } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
            >
                <input
                    id={inputId}
                    type="file"
                    accept={accept}
                    multiple={multiple}
                    disabled={disabled}
                    onChange={handleChange}
                    className="sr-only"
                />
                <span className="text-sm font-medium text-foreground">
                    Drop files here or browse
                </span>
                <span className="mt-1 text-xs text-(--muted)">
                    {accept ? `Accepted: ${accept}` : "Choose a file to upload"}
                </span>
            </label>
            {fileNames.length > 0 && (
                <ul className="mt-3 space-y-1 text-sm text-(--muted)">
                    {fileNames.map((fileName, index) => (
                        <li key={`${fileName}-${index}`}>{fileName}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export type ContainerProps = HTMLAttributes<HTMLDivElement>;

export function Container({ className = "", ...props }: ContainerProps) {
    return (
        <div
            className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}
            {...props}
        />
    );
}

export interface RowProps extends HTMLAttributes<HTMLDivElement> {
    gap?: 1 | 2 | 3 | 4 | 6 | 8;
}

const gapClasses = {
    1: "gap-1",
    2: "gap-2",
    3: "gap-3",
    4: "gap-4",
    6: "gap-6",
    8: "gap-8",
};

export function Row({ gap = 4, className = "", ...props }: RowProps) {
    return (
        <div
            className={`flex flex-row items-center ${gapClasses[gap]} ${className}`}
            {...props}
        />
    );
}

export function Stack({ gap = 4, className = "", ...props }: RowProps) {
    return (
        <div
            className={`flex flex-col ${gapClasses[gap]} ${className}`}
            {...props}
        />
    );
}

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
    columns?: 1 | 2 | 3 | 4;
    gap?: 2 | 3 | 4 | 6 | 8;
}

const columnClasses = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

const gridGapClasses = {
    2: "gap-2",
    3: "gap-3",
    4: "gap-4",
    6: "gap-6",
    8: "gap-8",
};

export function Grid({
    columns = 3,
    gap = 4,
    className = "",
    ...props
}: GridProps) {
    return (
        <div
            className={`grid ${columnClasses[columns]} ${gridGapClasses[gap]} ${className}`}
            {...props}
        />
    );
}

export interface TabItem {
    value: string;
    label: string;
    content: ReactNode;
    disabled?: boolean;
}

export interface TabsProps {
    items: TabItem[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    className?: string;
}

export function Tabs({
    items,
    value,
    defaultValue,
    onValueChange,
    className = "",
}: TabsProps) {
    const tabsId = useId();
    const [internalValue, setInternalValue] = useState(
        defaultValue ?? items[0]?.value ?? "",
    );
    const selectedValue = value ?? internalValue;
    const selectedTab = items.find((item) => item.value === selectedValue);

    function selectTab(nextValue: string) {
        setInternalValue(nextValue);
        onValueChange?.(nextValue);
    }

    function handleKeyDown(
        event: KeyboardEvent<HTMLButtonElement>,
        currentIndex: number,
    ) {
        const enabledItems = items
            .map((item, index) => ({ item, index }))
            .filter(({ item }) => !item.disabled);
        if (enabledItems.length === 0) return;

        const position = enabledItems.findIndex(
            ({ index }) => index === currentIndex,
        );
        let nextPosition = position;
        if (event.key === "ArrowRight") {
            nextPosition = (position + 1) % enabledItems.length;
        } else if (event.key === "ArrowLeft") {
            nextPosition = (position - 1 + enabledItems.length) % enabledItems.length;
        } else if (event.key === "Home") {
            nextPosition = 0;
        } else if (event.key === "End") {
            nextPosition = enabledItems.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        const nextItem = enabledItems[nextPosition];
        selectTab(nextItem.item.value);
        event.currentTarget.parentElement
            ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
            [nextItem.index]?.focus();
    }

    return (
        <div className={className}>
            <div
                role="tablist"
                aria-label="Tabs"
                className="flex gap-1 border-b border-(--border)"
            >
                {items.map((item, index) => (
                    <button
                        key={item.value}
                        id={`${tabsId}-tab-${item.value}`}
                        type="button"
                        role="tab"
                        aria-selected={selectedValue === item.value}
                        aria-controls={`${tabsId}-panel`}
                        tabIndex={selectedValue === item.value ? 0 : -1}
                        disabled={item.disabled}
                        onClick={() => selectTab(item.value)}
                        onKeyDown={(event) => handleKeyDown(event, index)}
                        className={`border-b-2 px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-(--accent) disabled:cursor-not-allowed disabled:opacity-50 ${
                            selectedValue === item.value
                                ? "border-(--accent) text-foreground"
                                : "border-transparent text-(--muted) hover:text-foreground"
                        }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
            {selectedTab && (
                <div
                    id={`${tabsId}-panel`}
                    role="tabpanel"
                    aria-labelledby={`${tabsId}-tab-${selectedTab.value}`}
                    tabIndex={0}
                    className="pt-4 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-(--accent)"
                >
                    {selectedTab.content}
                </div>
            )}
        </div>
    );
}
