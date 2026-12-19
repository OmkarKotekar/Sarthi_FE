"use client";

import {
    useId,
    useState,
    type ChangeEvent,
    type DragEvent,
    type KeyboardEvent,
} from "react";

export function usePasswordInput() {
    const [visible, setVisible] = useState(false);
    function toggleVisible() {
        setVisible((current) => !current);
    }
    return { visible, toggleVisible };
}

export function useFileUpload(
    onFilesSelected?: (files: File[]) => void,
) {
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

    function handleDragOver(event: DragEvent<HTMLLabelElement>, disabled: boolean) {
        if (!disabled) {
            event.preventDefault();
            setIsDragging(true);
        }
    }

    function handleDragLeave() {
        setIsDragging(false);
    }

    function handleDrop(event: DragEvent<HTMLLabelElement>, disabled: boolean) {
        event.preventDefault();
        setIsDragging(false);
        if (!disabled) selectFiles(event.dataTransfer.files);
    }

    return {
        inputId,
        fileNames,
        isDragging,
        handleChange,
        handleDragOver,
        handleDragLeave,
        handleDrop,
    };
}

export function useTabs<T extends { value: string; disabled?: boolean }>(
    items: T[],
    defaultValue?: string,
    value?: string,
    onValueChange?: (value: string) => void,
) {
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
        const position = enabledItems.findIndex(({ index }) => index === currentIndex);
        let nextPosition = position;
        if (event.key === "ArrowRight") nextPosition = (position + 1) % enabledItems.length;
        else if (event.key === "ArrowLeft") nextPosition = (position - 1 + enabledItems.length) % enabledItems.length;
        else if (event.key === "Home") nextPosition = 0;
        else if (event.key === "End") nextPosition = enabledItems.length - 1;
        else return;

        event.preventDefault();
        const nextItem = enabledItems[nextPosition];
        selectTab(nextItem.item.value);
        event.currentTarget.parentElement
            ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
            [nextItem.index]?.focus();
    }

    return { tabsId, selectedValue, selectedTab, selectTab, handleKeyDown };
}
