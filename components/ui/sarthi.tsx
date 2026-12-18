"use client";

import { useState, type FormEvent } from "react";
import { Avatar, Badge, Card, type BadgeVariant } from "./primitives";
import { Select, Textarea } from "./primitives";

export interface Workspace {
    id: string;
    name: string;
    description?: string;
    memberCount?: number;
    updatedAt?: string;
}

export function WorkspaceCard({
    workspace,
    className = "",
}: {
    workspace: Workspace;
    className?: string;
}) {
    return (
        <Card className={`p-5 ${className}`}>
            <div className="flex items-start justify-between gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-(--surface-elevated) font-semibold text-(--accent)">
                    {workspace.name.slice(0, 1).toUpperCase()}
                </div>
                {workspace.memberCount !== undefined && (
                    <Badge>{workspace.memberCount} members</Badge>
                )}
            </div>
            <h3 className="mt-4 font-semibold">{workspace.name}</h3>
            {workspace.description && (
                <p className="mt-1 text-sm leading-6 text-(--muted)">
                    {workspace.description}
                </p>
            )}
            {workspace.updatedAt && (
                <p className="mt-4 text-xs text-(--muted)">
                    Updated {workspace.updatedAt}
                </p>
            )}
        </Card>
    );
}

export function WorkspaceSwitcher({
    workspaces,
    value,
    onChange,
    className = "",
}: {
    workspaces: Workspace[];
    value: string;
    onChange: (workspaceId: string) => void;
    className?: string;
}) {
    return (
        <Select
            aria-label="Switch workspace"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className={className}
        >
            {workspaces.map((workspace) => (
                <option key={workspace.id} value={workspace.id}>
                    {workspace.name}
                </option>
            ))}
        </Select>
    );
}

export function MemberCard({
    name,
    role,
    avatarSrc,
    className = "",
}: {
    name: string;
    role: string;
    avatarSrc?: string;
    className?: string;
}) {
    return (
        <Card className={`flex items-center gap-3 p-4 ${className}`}>
            <Avatar name={name} src={avatarSrc} />
            <div className="min-w-0">
                <p className="truncate text-sm font-medium">{name}</p>
                <p className="mt-0.5 truncate text-xs text-(--muted)">{role}</p>
            </div>
        </Card>
    );
}

export type TaskStatusValue = "todo" | "in-progress" | "done";

const taskStatusSettings: Record<
    TaskStatusValue,
    { label: string; variant: BadgeVariant }
> = {
    todo: { label: "To do", variant: "default" },
    "in-progress": { label: "In progress", variant: "info" },
    done: { label: "Done", variant: "success" },
};

export function TaskStatus({
    status,
    className = "",
}: {
    status: TaskStatusValue;
    className?: string;
}) {
    const setting = taskStatusSettings[status];
    return (
        <Badge
            variant={setting.variant}
            className={className}
            data-status={status}
        >
            {setting.label}
        </Badge>
    );
}

export type TaskPriorityValue = "low" | "medium" | "high" | "urgent";

const taskPrioritySettings: Record<
    TaskPriorityValue,
    { label: string; variant: BadgeVariant }
> = {
    low: { label: "Low", variant: "default" },
    medium: { label: "Medium", variant: "info" },
    high: { label: "High", variant: "warning" },
    urgent: { label: "Urgent", variant: "danger" },
};

export function TaskPriority({
    priority,
    className = "",
}: {
    priority: TaskPriorityValue;
    className?: string;
}) {
    const setting = taskPrioritySettings[priority];
    return (
        <Badge
            variant={setting.variant}
            className={className}
            data-priority={priority}
        >
            {setting.label} priority
        </Badge>
    );
}

export function TaskAssignee({
    name,
    avatarSrc,
    className = "",
}: {
    name: string;
    avatarSrc?: string;
    className?: string;
}) {
    return (
        <span
            className={`inline-flex items-center gap-2 text-sm text-(--muted) ${className}`}
        >
            <Avatar name={name} src={avatarSrc} size="sm" />
            <span>{name}</span>
        </span>
    );
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatusValue;
    priority: TaskPriorityValue;
    assignee?: string;
    dueDate?: string;
}

export function TaskCard({
    task,
    className = "",
}: {
    task: Task;
    className?: string;
}) {
    return (
        <Card className={`p-5 ${className}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <TaskStatus status={task.status} />
                <TaskPriority priority={task.priority} />
            </div>
            <h3 className="mt-4 font-semibold">{task.title}</h3>
            {task.description && (
                <p className="mt-1 text-sm leading-6 text-(--muted)">
                    {task.description}
                </p>
            )}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-(--border) pt-4">
                {task.assignee ? (
                    <TaskAssignee name={task.assignee} />
                ) : (
                    <span className="text-sm text-(--muted)">Unassigned</span>
                )}
                {task.dueDate && (
                    <time className="text-xs text-(--muted)">
                        {task.dueDate}
                    </time>
                )}
            </div>
        </Card>
    );
}

export function CommentBox({
    onSubmit,
    placeholder = "Write a comment...",
    className = "",
}: {
    onSubmit: (comment: string) => void;
    placeholder?: string;
    className?: string;
}) {
    const [comment, setComment] = useState("");

    function submitComment(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const trimmedComment = comment.trim();
        if (!trimmedComment) return;
        onSubmit(trimmedComment);
        setComment("");
    }

    return (
        <form onSubmit={submitComment} className={`space-y-3 ${className}`}>
            <Textarea
                aria-label="Comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder={placeholder}
                rows={3}
            />
            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={!comment.trim()}
                    className="rounded-xl bg-(--accent) px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Post comment
                </button>
            </div>
        </form>
    );
}

export interface ActivityItem {
    id: string;
    actor: string;
    action: string;
    target: string;
    time: string;
    avatarSrc?: string;
}

export function ActivityFeed({
    items,
    className = "",
}: {
    items: ActivityItem[];
    className?: string;
}) {
    if (items.length === 0) {
        return (
            <p className={`text-sm text-(--muted) ${className}`}>
                No recent activity.
            </p>
        );
    }

    return (
        <ol className={`space-y-5 ${className}`}>
            {items.map((item) => (
                <li key={item.id} className="flex items-start gap-3">
                    <Avatar name={item.actor} src={item.avatarSrc} size="sm" />
                    <div className="min-w-0 flex-1">
                        <p className="text-sm text-foreground">
                            <span className="font-medium">{item.actor}</span>{" "}
                            {item.action}{" "}
                            <span className="font-medium">{item.target}</span>
                        </p>
                        <time className="mt-1 block text-xs text-(--muted)">
                            {item.time}
                        </time>
                    </div>
                </li>
            ))}
        </ol>
    );
}

export function NotificationItem({
    title,
    message,
    time,
    unread = false,
    onMarkRead,
    className = "",
}: {
    title: string;
    message: string;
    time: string;
    unread?: boolean;
    onMarkRead?: () => void;
    className?: string;
}) {
    return (
        <article
            className={`flex items-start gap-3 rounded-xl border border-(--border) p-4 ${
                unread ? "bg-(--surface-elevated)" : "bg-(--surface)"
            } ${className}`}
        >
            <span
                aria-label={unread ? "Unread" : "Read"}
                className={`mt-1.5 size-2 shrink-0 rounded-full ${
                    unread ? "bg-(--accent)" : "bg-transparent"
                }`}
            />
            <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-foreground">
                    {title}
                </h3>
                <p className="mt-1 text-sm text-(--muted)">{message}</p>
                <time className="mt-2 block text-xs text-(--muted)">
                    {time}
                </time>
            </div>
            {unread && onMarkRead && (
                <button
                    type="button"
                    onClick={onMarkRead}
                    className="shrink-0 text-xs font-medium text-(--accent) hover:underline focus-visible:outline-2 focus-visible:outline-(--accent)"
                >
                    Mark read
                </button>
            )}
        </article>
    );
}

