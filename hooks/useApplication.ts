"use client";

import {
    useEffect,
    useId,
    useRef,
    useState,
    type KeyboardEvent,
    type MouseEvent,
    type SyntheticEvent,
} from "react";

export function useModal(open: boolean, onClose: () => void) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        else if (!open && dialog.open) dialog.close();
    }, [open]);

    function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
        event.preventDefault();
        onClose();
    }

    function handleClick(event: MouseEvent<HTMLDialogElement>) {
        if (event.target === event.currentTarget) onClose();
    }

    return { dialogRef, titleId, handleCancel, handleClick };
}

export function useDropdownMenu() {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const menuId = useId();

    useEffect(() => {
        if (!open) return;
        function closeOnOutsideClick(event: PointerEvent) {
            if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
                setOpen(false);
            }
        }
        document.addEventListener("pointerdown", closeOnOutsideClick);
        return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
    }, [open]);

    function toggleOpen() {
        setOpen((current) => !current);
    }

    function closeMenu() {
        setOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        if (event.key === "Escape") setOpen(false);
    }

    return { open, rootRef, menuId, toggleOpen, closeMenu, handleKeyDown };
}
