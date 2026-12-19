"use client";

import Image from "next/image";
import {
    forwardRef,
    type HTMLAttributes,
    type     InputHTMLAttributes,
    type LabelHTMLAttributes,
    type SelectHTMLAttributes,
    type TextareaHTMLAttributes,
} from "react";
import { useAvatar } from "@/hooks/usePrimitives";

const fieldClassName =
    "w-full rounded-xl border border-(--border) bg-(--surface) px-3.5 py-2.5 text-sm text-foreground placeholder:text-(--muted) outline-none transition focus-visible:border-(--accent) focus-visible:ring-2 focus-visible:ring-(--accent) disabled:cursor-not-allowed disabled:opacity-60";

export const Textarea = forwardRef<
    HTMLTextAreaElement,
    TextareaHTMLAttributes<HTMLTextAreaElement>
>(function Textarea({ className = "", ...props }, ref) {
    return (
        <textarea
            ref={ref}
            className={`${fieldClassName} min-h-24 resize-y ${className}`}
            {...props}
        />
    );
});

export const Label = forwardRef<
    HTMLLabelElement,
    LabelHTMLAttributes<HTMLLabelElement>
>(function Label({ className = "", ...props }, ref) {
    return (
        <label
            ref={ref}
            className={`text-sm font-medium text-foreground ${className}`}
            {...props}
        />
    );
});

export const Checkbox = forwardRef<
    HTMLInputElement,
    Omit<InputHTMLAttributes<HTMLInputElement>, "type">
>(function Checkbox({ className = "", ...props }, ref) {
    return (
        <input
            ref={ref}
            type="checkbox"
            className={`size-4 rounded border-(--border) accent-(--accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
            {...props}
        />
    );
});

export const RadioButton = forwardRef<
    HTMLInputElement,
    Omit<InputHTMLAttributes<HTMLInputElement>, "type">
>(function RadioButton({ className = "", ...props }, ref) {
    return (
        <input
            ref={ref}
            type="radio"
            className={`size-4 accent-(--accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
            {...props}
        />
    );
});

export interface SwitchProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    label: string;
    disabled?: boolean;
    className?: string;
}

export function Switch({
    checked,
    onCheckedChange,
    label,
    disabled = false,
    className = "",
}: SwitchProps) {
    return (
        <span className={`inline-flex items-center gap-3 ${className}`}>
            <button
                type="button"
                role="switch"
                aria-label={label}
                aria-checked={checked}
                disabled={disabled}
                onClick={() => onCheckedChange(!checked)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) disabled:cursor-not-allowed disabled:opacity-50 ${
                    checked ? "bg-(--accent)" : "bg-(--surface-elevated)"
                }`}
            >
                <span
                    className={`size-5 rounded-full bg-white shadow-sm transition-transform ${
                        checked ? "translate-x-5" : "translate-x-0.5"
                    }`}
                />
            </button>
            <span className="text-sm text-foreground">{label}</span>
        </span>
    );
}

export const Select = forwardRef<
    HTMLSelectElement,
    SelectHTMLAttributes<HTMLSelectElement>
>(function Select({ className = "", children, ...props }, ref) {
    return (
        <select
            ref={ref}
            className={`${fieldClassName} ${className}`}
            {...props}
        >
            {children}
        </select>
    );
});

export type BadgeVariant =
    | "default"
    | "success"
    | "warning"
    | "danger"
    | "info";

const badgeVariants: Record<BadgeVariant, string> = {
    default: "bg-(--surface-elevated) text-foreground",
    success: "bg-emerald-500/10 text-(--badge-success)",
    warning: "bg-amber-500/10 text-(--badge-warning)",
    danger: "bg-rose-500/10 text-(--badge-danger)",
    info: "bg-sky-500/10 text-(--badge-info)",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
}

export function Badge({
    variant = "default",
    className = "",
    ...props
}: BadgeProps) {
    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${badgeVariants[variant]} ${className}`}
            {...props}
        />
    );
}

export interface AvatarProps {
    name: string;
    src?: string;
    size?: "sm" | "md" | "lg";
    className?: string;
}

const avatarSizes = {
    sm: "size-8 text-xs",
    md: "size-10 text-sm",
    lg: "size-14 text-base",
};

const avatarDimensions = {
    sm: 32,
    md: 40,
    lg: 56,
};

export function Avatar({
    name,
    src,
    size = "md",
    className = "",
}: AvatarProps) {
    const { failedSrc, setFailedSrc } = useAvatar();
    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("");

    return (
        <span
            role="img"
            aria-label={name}
            className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-(--surface-elevated) font-semibold text-(--accent) ${avatarSizes[size]} ${className}`}
        >
            {src && failedSrc !== src ? (
                <Image
                    src={src}
                    alt=""
                    width={avatarDimensions[size]}
                    height={avatarDimensions[size]}
                    unoptimized
                    onError={() => setFailedSrc(src)}
                    className="absolute inset-0 size-full object-cover"
                />
            ) : (
                initials || "?"
            )}
        </span>
    );
}

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
    function Card({ className = "", ...props }, ref) {
        return (
            <div
                ref={ref}
                className={`rounded-2xl border border-(--border) bg-(--surface) text-foreground shadow-sm ${className}`}
                {...props}
            />
        );
    },
);

export interface SeparatorProps {
    orientation?: "horizontal" | "vertical";
    className?: string;
}

export function Separator({
    orientation = "horizontal",
    className = "",
}: SeparatorProps) {
    const isHorizontal = orientation === "horizontal";

    return (
        <div
            role="separator"
            aria-orientation={orientation}
            className={`${isHorizontal ? "h-px w-full" : "h-full w-px"} bg-(--border) ${className}`}
        />
    );
}

export type SkeletonProps = HTMLAttributes<HTMLDivElement>;

export function Skeleton({ className = "", ...props }: SkeletonProps) {
    return (
        <div
            aria-hidden="true"
            className={`animate-pulse rounded-lg bg-(--surface-elevated) ${className}`}
            {...props}
        />
    );
}
