"use client";

import { useState, type ReactNode } from "react";
import {
    ActivityFeed,
    Alert,
    Avatar,
    Badge,
    Card,
    Checkbox,
    CommentBox,
    Container,
    DatePicker,
    DropdownMenu,
    Drawer,
    EmptyState,
    FileUpload,
    FormField,
    Grid,
    Header,
    Label,
    Loader,
    MemberCard,
    Modal,
    NotificationItem,
    PasswordInput,
    RadioButton,
    Row,
    SearchInput,
    Select,
    Separator,
    Sidebar,
    Skeleton,
    Stack,
    Switch,
    Tabs,
    TaskAssignee,
    TaskCard,
    TaskPriority,
    TaskStatus,
    Textarea,
    Toast,
    Tooltip,
    WorkspaceCard,
    WorkspaceSwitcher,
    type ActivityItem,
    type Task,
    type Workspace,
} from "@/components/ui";

function DemoCard({
    title,
    children,
    className = "",
}: {
    title: string;
    children: ReactNode;
    className?: string;
}) {
    return (
        <Card className={`p-5 ${className}`}>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
                {title}
            </h3>
            {children}
        </Card>
    );
}

function PhaseHeading({
    number,
    title,
    description,
}: {
    number: string;
    title: string;
    description: string;
}) {
    return (
        <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--accent)">
                {number} / Component library
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
                {title}
            </h2>
            <p className="mt-3 leading-7 text-(--muted)">{description}</p>
        </div>
    );
}

export function ComponentLibraryShowcase() {
    const [marketingEnabled, setMarketingEnabled] = useState(true);
    const [selectedPlan, setSelectedPlan] = useState("team");
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [activeWorkspace, setActiveWorkspace] = useState("studio");
    const [selectedTab, setSelectedTab] = useState("overview");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [isUnread, setIsUnread] = useState(true);
    const [lastComment, setLastComment] = useState("");

    const workspaces: Workspace[] = [
        {
            id: "studio",
            name: "Sarthi Studio",
            description: "Design and product collaboration",
            memberCount: 8,
            updatedAt: "today",
        },
        {
            id: "operations",
            name: "Operations",
            description: "Keep day-to-day work moving",
            memberCount: 12,
        },
    ];

    const task: Task = {
        id: "task-1",
        title: "Prepare the product launch",
        description: "Review final assets and coordinate the release checklist.",
        status: "in-progress",
        priority: "high",
        assignee: "Ava Patel",
        dueDate: "Due Dec 22",
    };

    const activityItems: ActivityItem[] = [
        {
            id: "activity-1",
            actor: "Ava Patel",
            action: "updated",
            target: "the launch checklist",
            time: "12 minutes ago",
        },
        {
            id: "activity-2",
            actor: "Noah Kim",
            action: "joined",
            target: "Sarthi Studio",
            time: "1 hour ago",
        },
    ];

    return (
        <div id="library" className="space-y-16 scroll-mt-24">
            <section id="phase-1" className="space-y-7 scroll-mt-24">
                <PhaseHeading
                    number="01"
                    title="Essential UI"
                    description="Accessible everyday primitives with shared focus, surface, and text styles."
                />
                <Grid columns={2} gap={4}>
                    <DemoCard title="Label, Textarea, and Checkbox">
                        <Stack gap={4}>
                            <div className="space-y-2">
                                <Label htmlFor="demo-message">Message</Label>
                                <Textarea
                                    id="demo-message"
                                    placeholder="Write a short update..."
                                />
                            </div>
                            <label className="flex items-center gap-2 text-sm text-foreground">
                                <Checkbox
                                    checked={marketingEnabled}
                                    onChange={(event) =>
                                        setMarketingEnabled(
                                            event.target.checked,
                                        )
                                    }
                                />
                                Send me product updates
                            </label>
                        </Stack>
                    </DemoCard>
                    <DemoCard title="Radio Button and Switch">
                        <Stack gap={4}>
                            <div className="flex flex-wrap gap-5">
                                <label className="flex items-center gap-2 text-sm">
                                    <RadioButton
                                        name="plan"
                                        value="personal"
                                        checked={selectedPlan === "personal"}
                                        onChange={() =>
                                            setSelectedPlan("personal")
                                        }
                                    />
                                    Personal
                                </label>
                                <label className="flex items-center gap-2 text-sm">
                                    <RadioButton
                                        name="plan"
                                        value="team"
                                        checked={selectedPlan === "team"}
                                        onChange={() =>
                                            setSelectedPlan("team")
                                        }
                                    />
                                    Team
                                </label>
                            </div>
                            <Switch
                                checked={marketingEnabled}
                                onCheckedChange={setMarketingEnabled}
                                label="Product updates"
                            />
                        </Stack>
                    </DemoCard>
                    <DemoCard title="Select and Badge">
                        <Stack gap={4}>
                            <Select
                                aria-label="Choose a workspace plan"
                                value={selectedPlan}
                                onChange={(event) =>
                                    setSelectedPlan(event.target.value)
                                }
                            >
                                <option value="personal">Personal</option>
                                <option value="team">Team</option>
                                <option value="enterprise">Enterprise</option>
                            </Select>
                            <Row className="flex-wrap">
                                <Badge>Default</Badge>
                                <Badge variant="success">Complete</Badge>
                                <Badge variant="warning">Review</Badge>
                                <Badge variant="danger">Blocked</Badge>
                                <Badge variant="info">In progress</Badge>
                            </Row>
                        </Stack>
                    </DemoCard>
                    <DemoCard title="Avatar and Card">
                        <Row>
                            <Avatar name="Ava Patel" size="lg" />
                            <Avatar name="Noah Kim" size="md" />
                            <Card className="flex-1 p-4">
                                <p className="text-sm font-semibold">
                                    A simple card
                                </p>
                                <p className="mt-1 text-xs text-(--muted)">
                                    Content with a clear surface and border.
                                </p>
                            </Card>
                        </Row>
                    </DemoCard>
                    <DemoCard title="Separator">
                        <Stack gap={3}>
                            <span className="text-sm">Account details</span>
                            <Separator />
                            <span className="text-sm text-(--muted)">
                                Shared with your team
                            </span>
                        </Stack>
                    </DemoCard>
                    <DemoCard title="Skeleton">
                        <Stack gap={3}>
                            <Skeleton className="h-4 w-2/5" />
                            <Skeleton className="h-3 w-full" />
                            <Skeleton className="h-3 w-4/5" />
                        </Stack>
                    </DemoCard>
                </Grid>
            </section>

            <section id="phase-2" className="space-y-7 scroll-mt-24">
                <PhaseHeading
                    number="02"
                    title="Forms and layout"
                    description="Practical form controls and small layout helpers for composing responsive screens."
                />
                <Grid columns={2} gap={4}>
                    <DemoCard title="FormField, SearchInput, and PasswordInput">
                        <Stack gap={4}>
                            <FormField
                                label="Search"
                                htmlFor="demo-search"
                                hint="Search workspaces and tasks."
                            >
                                <SearchInput
                                    id="demo-search"
                                    placeholder="Search..."
                                />
                            </FormField>
                            <FormField
                                label="Password"
                                htmlFor="demo-password"
                            >
                                <PasswordInput
                                    id="demo-password"
                                    placeholder="Enter a password"
                                />
                            </FormField>
                        </Stack>
                    </DemoCard>
                    <DemoCard title="DatePicker and FileUpload">
                        <Stack gap={4}>
                            <FormField
                                label="Due date"
                                htmlFor="demo-date-picker"
                            >
                                <DatePicker
                                    id="demo-date-picker"
                                    value={selectedDate}
                                    onChange={setSelectedDate}
                                />
                            </FormField>
                            <FileUpload
                                accept=".pdf,.png,.jpg"
                                multiple
                            />
                        </Stack>
                    </DemoCard>
                    <DemoCard title="Container, Row, Stack, and Grid">
                        <Container className="rounded-xl bg-(--surface-elevated) py-3">
                            <Stack gap={3}>
                                <Row className="justify-between">
                                    <span className="text-sm font-medium">
                                        Responsive layout
                                    </span>
                                    <Badge variant="success">Ready</Badge>
                                </Row>
                                <Grid columns={2} gap={2}>
                                    <div className="rounded-lg bg-(--surface) p-2 text-xs">
                                        Grid item
                                    </div>
                                    <div className="rounded-lg bg-(--surface) p-2 text-xs">
                                        Grid item
                                    </div>
                                </Grid>
                            </Stack>
                        </Container>
                    </DemoCard>
                    <DemoCard title="Tabs">
                        <Tabs
                            value={selectedTab}
                            onValueChange={setSelectedTab}
                            items={[
                                {
                                    value: "overview",
                                    label: "Overview",
                                    content:
                                        "See the latest updates across your workspace.",
                                },
                                {
                                    value: "members",
                                    label: "Members",
                                    content:
                                        "Manage the people collaborating with you.",
                                },
                                {
                                    value: "settings",
                                    label: "Settings",
                                    content:
                                        "Adjust workspace preferences and access.",
                                },
                            ]}
                        />
                    </DemoCard>
                </Grid>
            </section>

            <section id="phase-3" className="space-y-7 scroll-mt-24">
                <PhaseHeading
                    number="03"
                    title="Application UI"
                    description="Navigation, overlays, feedback, and loading patterns for complete product experiences."
                />
                <Grid columns={2} gap={4}>
                    <DemoCard title="Header and Sidebar">
                        <Stack gap={3}>
                            <Header
                                title="Workspace"
                                brand={
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-(--accent) text-sm font-semibold text-background">
                                        S
                                    </span>
                                }
                                actions={
                                    <Avatar name="Ava Patel" size="sm" />
                                }
                            />
                            <Sidebar
                                title="Workspace navigation"
                                activeHref="#overview"
                                items={[
                                    { label: "Overview", href: "#overview" },
                                    { label: "Tasks", href: "#tasks" },
                                    { label: "Members", href: "#members" },
                                ]}
                            />
                        </Stack>
                    </DemoCard>
                    <DemoCard title="Modal and Drawer">
                        <Row className="flex-wrap">
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(true)}
                                className="rounded-xl bg-(--accent) px-4 py-2.5 text-sm font-medium text-background hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-(--accent)"
                            >
                                Open modal
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsDrawerOpen(true)}
                                className="rounded-xl border border-(--border) px-4 py-2.5 text-sm font-medium hover:bg-(--surface-elevated) focus-visible:outline-2 focus-visible:outline-(--accent)"
                            >
                                Open drawer
                            </button>
                        </Row>
                        <Modal
                            open={isModalOpen}
                            onClose={() => setIsModalOpen(false)}
                            title="Confirm changes"
                        >
                            <p className="text-sm text-(--muted)">
                                Your workspace settings are ready to be saved.
                            </p>
                        </Modal>
                        <Drawer
                            open={isDrawerOpen}
                            onClose={() => setIsDrawerOpen(false)}
                            title="Workspace details"
                        >
                            <p className="text-sm text-(--muted)">
                                Review members, projects, and workspace
                                preferences here.
                            </p>
                        </Drawer>
                    </DemoCard>
                    <DemoCard title="Dropdown Menu and Tooltip">
                        <Row className="flex-wrap">
                            <DropdownMenu
                                label="Actions"
                                items={[
                                    {
                                        label: "Copy link",
                                        onSelect: () =>
                                            setToastMessage("Link copied."),
                                    },
                                    {
                                        label: "Archive",
                                        onSelect: () =>
                                            setToastMessage(
                                                "Workspace archived.",
                                            ),
                                    },
                                ]}
                            />
                            <Tooltip content="Invite a teammate">
                                <button
                                    type="button"
                                    className="rounded-xl border border-(--border) px-4 py-2.5 text-sm hover:bg-(--surface-elevated) focus-visible:outline-2 focus-visible:outline-(--accent)"
                                >
                                    Invite
                                </button>
                            </Tooltip>
                        </Row>
                    </DemoCard>
                    <DemoCard title="Toast and Alert">
                        <Stack gap={3}>
                            <Alert title="Changes saved" variant="success">
                                Your updates are now visible to the team.
                            </Alert>
                            {toastMessage ? (
                                <Toast
                                    title={toastMessage}
                                    onDismiss={() => setToastMessage("")}
                                />
                            ) : (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setToastMessage("Workspace updated.")
                                    }
                                    className="self-start rounded-xl border border-(--border) px-3 py-2 text-sm hover:bg-(--surface-elevated)"
                                >
                                    Show toast
                                </button>
                            )}
                        </Stack>
                    </DemoCard>
                    <DemoCard title="Loader and Empty State">
                        <Stack gap={4}>
                            <Loader label="Loading workspace" />
                            <EmptyState
                                title="No projects yet"
                                description="Create a project to start organizing your team's work."
                                action={
                                    <button
                                        type="button"
                                        className="rounded-xl bg-(--accent) px-4 py-2 text-sm font-medium text-background hover:bg-(--accent-hover)"
                                    >
                                        Create project
                                    </button>
                                }
                            />
                        </Stack>
                    </DemoCard>
                </Grid>
            </section>

            <section id="phase-4" className="space-y-7 scroll-mt-24">
                <PhaseHeading
                    number="04"
                    title="SARTHI components"
                    description="Reusable workspace, member, task, and collaboration patterns shaped for SARTHI."
                />
                <Grid columns={2} gap={4}>
                    <DemoCard title="WorkspaceCard and WorkspaceSwitcher">
                        <Stack gap={4}>
                            <WorkspaceSwitcher
                                workspaces={workspaces}
                                value={activeWorkspace}
                                onChange={setActiveWorkspace}
                            />
                            <WorkspaceCard
                                workspace={
                                    workspaces.find(
                                        (workspace) =>
                                            workspace.id === activeWorkspace,
                                    ) ?? workspaces[0]
                                }
                            />
                        </Stack>
                    </DemoCard>
                    <DemoCard title="MemberCard and TaskAssignee">
                        <Stack gap={4}>
                            <MemberCard
                                name="Ava Patel"
                                role="Product designer"
                            />
                            <TaskAssignee name="Ava Patel" />
                        </Stack>
                    </DemoCard>
                    <DemoCard title="TaskCard, TaskStatus, and TaskPriority">
                        <Stack gap={4}>
                            <Row>
                                <TaskStatus status="todo" />
                                <TaskStatus status="done" />
                                <TaskPriority priority="urgent" />
                            </Row>
                            <TaskCard task={task} />
                        </Stack>
                    </DemoCard>
                    <DemoCard title="CommentBox">
                        <CommentBox
                            onSubmit={(comment) => setLastComment(comment)}
                        />
                        {lastComment && (
                            <p className="mt-3 text-sm text-(--muted)">
                                Last comment: {lastComment}
                            </p>
                        )}
                    </DemoCard>
                    <DemoCard title="ActivityFeed">
                        <ActivityFeed items={activityItems} />
                    </DemoCard>
                    <DemoCard title="NotificationItem">
                        <NotificationItem
                            title="Task assigned to you"
                            message="Ava assigned you “Prepare the product launch”."
                            time="5 minutes ago"
                            unread={isUnread}
                            onMarkRead={() => setIsUnread(false)}
                        />
                    </DemoCard>
                </Grid>
            </section>
        </div>
    );
}
