"use client";

import { useState, type FormEvent } from "react";

export function useCommentBox(onSubmit: (comment: string) => void) {
    const [comment, setComment] = useState("");

    function submitComment(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const trimmedComment = comment.trim();
        if (!trimmedComment) return;
        onSubmit(trimmedComment);
        setComment("");
    }

    function handleCommentChange(value: string) {
        setComment(value);
    }

    return { comment, submitComment, handleCommentChange };
}
