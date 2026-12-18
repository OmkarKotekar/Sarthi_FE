"use client";

import {
    useEffect,
    useId,
    useRef,
    useState,
    type ReactNode,
} from "react";

export interface NavigationItem {
    label: string;
    href: string;
}

export interface SidebarProps {
    items: NavigationItem[];
    activeHref?: string;
    title?: string;
    className?: string;
}

export function Sidebar({
    items,
    activeHref,
    title = "Navigation",
    className = "",
}: SidebarProps) {
    return (
        <aside
            aria-label={title}
            className={`w-full border-r border-(--border) bg-(--surface) p-4 ${className}`}
        >
            <nav aria-label={title} className="space-y-1">
                {items.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        aria-current={
                            activeHref === item.href ? "page" : undefined
                        }
                        className={`block rounded-xl px-3 py-2.5 text-sm transition-colors ${
                            activeHref === item.href
                                ? "bg-(--surface-elevated) font-medium text-foreground"
                                : "text-(--muted) hover:bg-(--surface-elevated) hover:text-foreground"
                        }`}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>
        </aside>
    );
}

export interface HeaderProps {
    title: string;
    brand?: ReactNode;
    actions?: ReactNode;
    className?: string;
}

export function Header({
    title,
    brand,
    actions,
    className = "",
}: HeaderProps) {
    return (
        <header
            className={`flex min-h-16 items-center justify-between gap-4 border-b border-(--border) bg-(--surface) px-5 py-3 ${className}`}
        >
            <div className="flex min-w-0 items-center gap-3">
                {brand}
                <h1 className="truncate text-base font-semibold text-foreground">
                    {title}
                </h1>
            </div>
            {actions && (
                <div className="flex shrink-0 items-center gap-2">{actions}</div>
            )}
        </header>
    );
}

export interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    className?: string;
    placement?: "center" | "left" | "right";
}

const modalPlacements = {
    center: "m-auto max-h-[calc(100dvh-2rem)] max-w-lg",
    left: "fixed inset-y-0 left-0 m-0 h-dvh max-h-none max-w-md rounded-l-none",
    right: "fixed inset-y-0 right-0 m-0 h-dvh max-h-none max-w-md rounded-r-none",
};

export function Modal({
    open,
    onClose,
    title,
    children,
    className = "",
    placement = "center",
}: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open, onClose]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
            className={`w-[calc(100%-2rem)] rounded-2xl border border-(--border) bg-(--surface) p-0 text-foreground shadow-2xl backdrop:bg-black/50 ${modalPlacements[placement]} ${className}`}
        >
            <div className="flex items-center justify-between gap-4 border-b border-(--border) px-5 py-4">
                <h2 id={titleId} className="text-base font-semibold">
                    {title}
                </h2>
                <button
                    type="button"
                    aria-label="Close dialog"
                    onClick={onClose}
                    className="rounded-lg px-2 py-1 text-sm text-(--muted) hover:bg-(--surface-elevated) hover:text-foreground focus-visible:outline-2 focus-visible:outline-(--accent)"
                >
                    Close
                </button>
            </div>
            <div className="p-5">{children}</div>
        </dialog>
    );
}

export interface DrawerProps extends Omit<ModalProps, "placement"> {
    side?: "left" | "right";
}

export function Drawer({ side = "right", ...props }: DrawerProps) {
    return <Modal {...props} placement={side} />;
}

export interface DropdownMenuItem {
    label: string;
    onSelect: () => void;
    disabled?: boolean;
}

export interface DropdownMenuProps {
    label: string;
    items: DropdownMenuItem[];
    className?: string;
}

export function DropdownMenu({
    label,
    items,
    className = "",
}: DropdownMenuProps) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const menuId = useId();

    useEffect(() => {
        if (!open) return;

        function closeOnOutsideClick(event: PointerEvent) {
            if (
                event.target instanceof Node &&
                !rootRef.current?.contains(event.target)
            ) {
                setOpen(false);
            }
        }

        document.addEventListener("pointerdown", closeOnOutsideClick);
        return () =>
            document.removeEventListener("pointerdown", closeOnOutsideClick);
    }, [open]);

    return (
        <div
            ref={rootRef}
            className={`relative inline-block ${className}`}
            onKeyDown={(event) => {
                if (event.key === "Escape") setOpen(false);
            }}
        >
            <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={open}
                aria-controls={menuId}
                onClick={() => setOpen((current) => !current)}
                className="inline-flex items-center gap-2 rounded-xl border border-(--border) bg-(--surface) px-3.5 py-2.5 text-sm font-medium text-foreground hover:bg-(--surface-elevated) focus-visible:outline-2 focus-visible:outline-(--accent)"
            >
                {label}
                <span aria-hidden="true">⌄</span>
            </button>
            {open && (
                <div
                    id={menuId}
                    role="menu"
                    className="absolute right-0 z-30 mt-2 min-w-48 rounded-xl border border-(--border) bg-(--surface) p-1.5 shadow-xl"
                >
                    {items.map((item) => (
                        <button
                            key={item.label}
                            type="button"
                            role="menuitem"
                            disabled={item.disabled}
                            onClick={() => {
                                item.onSelect();
                                setOpen(false);
                            }}
                            className="block w-full rounded-lg px-3 py-2 text-left text-sm text-foreground hover:bg-(--surface-elevated) focus-visible:outline-2 focus-visible:outline-(--accent) disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export interface TooltipProps {
    content: string;
    children: ReactNode;
    className?: string;
}

export function Tooltip({
    content,
    children,
    className = "",
}: TooltipProps) {
    const tooltipId = useId();

    return (
        <span
            className={`group relative inline-flex ${className}`}
            aria-describedby={tooltipId}
        >
            {children}
            <span
                id={tooltipId}
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1.5 text-xs text-background opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            >
                {content}
            </span>
        </span>
    );
}

export type AlertVariant = "info" | "success" | "warning" | "danger";

const alertVariants: Record<AlertVariant, string> = {
    info: "border-sky-500/30 bg-sky-500/5",
    success: "border-emerald-500/30 bg-emerald-500/5",
    warning: "border-amber-500/30 bg-amber-500/5",
    danger: "border-rose-500/30 bg-rose-500/5",
};

export interface AlertProps {
    title: string;
    children: ReactNode;
    variant?: AlertVariant;
    className?: string;
}

export function Alert({
    title,
    children,
    variant = "info",
    className = "",
}: AlertProps) {
    return (
        <div
            role={variant === "danger" ? "alert" : "status"}
            className={`rounded-xl border p-4 ${alertVariants[variant]} ${className}`}
        >
            <p className="text-sm font-semibold text-foreground">{title}</p>
            <div className="mt-1 text-sm text-(--muted)">{children}</div>
        </div>
    );
}

export interface ToastProps {
    title: string;
    description?: string;
    variant?: "default" | "success" | "danger";
    onDismiss?: () => void;
    className?: string;
}

export function Toast({
    title,
    description,
    variant = "default",
    onDismiss,
    className = "",
}: ToastProps) {
    const isDanger = variant === "danger";

    return (
        <div
            role={isDanger ? "alert" : "status"}
            aria-live={isDanger ? "assertive" : "polite"}
            className={`flex items-start justify-between gap-4 rounded-2xl border border-(--border) bg-(--surface) p-4 text-foreground shadow-lg ${className}`}
        >
            <div>
                <p className="text-sm font-semibold">{title}</p>
                {description && (
                    <p className="mt-1 text-sm text-(--muted)">
                        {description}
                    </p>
                )}
            </div>
            {onDismiss && (
                <button
                    type="button"
                    aria-label="Dismiss notification"
                    onClick={onDismiss}
                    className="shrink-0 rounded px-2 text-sm text-(--muted) hover:text-foreground focus-visible:outline-2 focus-visible:outline-(--accent)"
                >
                    ×
                </button>
            )}
        </div>
    );
}

export function Loader({
    label = "Loading",
    className = "",
}: {
    label?: string;
    className?: string;
}) {
    return (
        <span
            role="status"
            aria-label={label}
            className={`inline-flex items-center gap-2 text-sm text-(--muted) ${className}`}
        >
            <span
                aria-hidden="true"
                className="size-4 animate-spin rounded-full border-2 border-(--border) border-t-(--accent)"
            />
            {label}
        </span>
    );
}

export interface EmptyStateProps {
    title: string;
    description?: string;
    action?: ReactNode;
    className?: string;
}

export function EmptyState({
    title,
    description,
    action,
    className = "",
}: EmptyStateProps) {
    return (
        <div
            className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-(--border) px-6 py-10 text-center ${className}`}
        >
            <div className="mb-4 flex size-11 items-center justify-center rounded-full bg-(--surface-elevated) text-xl text-(--accent)">
                <span aria-hidden="true">—</span>
            </div>
            <h3 className="text-base font-semibold text-foreground">{title}</h3>
            {description && (
                <p className="mt-2 max-w-sm text-sm leading-6 text-(--muted)">
                    {description}
                </p>
            )}
            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}
