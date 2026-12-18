# SARTHI

**One platform. Everything in sync.**

SARTHI is a front-end project for bringing personal plans, home life, and team
work into one connected experience. Its interface is designed around focused
workspaces, clear priorities, and collaboration that feels calm and practical.

![SARTHI logo](./public/sarthi-logo-v2.png)

> **Project status:** The landing page and component showcase are implemented.
> Login and registration are currently demo UI and are not connected to an
> authentication service.

## What’s inside

- **Product landing page** — an overview of SARTHI’s vision and personal,
  family, and team workspaces.
- **Reusable UI library** — accessible form controls, layout primitives,
  overlays, feedback patterns, and SARTHI workspace and task components.
- **Interactive component guide** — explore examples and switch between light
  and dark themes at `/ui`.
- **Authentication route scaffolds** — `/login` and `/register` currently
  share a placeholder form.

## Routes

| Route | Description |
| --- | --- |
| `/` | SARTHI landing page |
| `/login` | Login UI scaffold |
| `/register` | Registration UI scaffold |
| `/ui` | Interactive design-system and component guide |

## Tech stack

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4

## Getting started

### Prerequisites

- Node.js 20.9 or later
- npm

### Install and run

```bash
git clone --branch UAT https://github.com/OmkarKotekar/Sarthi_FE.git
cd Sarthi_FE
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

Run `npm run build` before `npm run start`.

## UI components

Import components from the shared barrel:

```tsx
import { Badge, TaskCard } from "@/components/ui";
```

The library includes:

- **Primitives:** `Button`, `Input`, `Textarea`, `Label`, `Checkbox`,
  `RadioButton`, `Switch`, `Select`, `Badge`, `Avatar`, `Card`, `Separator`,
  `Skeleton`, and `Calendar`.
- **Forms and layout:** `FormField`, `SearchInput`, `PasswordInput`,
  `DatePicker`, `FileUpload`, `Container`, `Row`, `Stack`, `Grid`, and `Tabs`.
- **Application UI:** `Sidebar`, `Header`, `Modal`, `Drawer`, `DropdownMenu`,
  `Tooltip`, `Toast`, `Alert`, `Loader`, and `EmptyState`.
- **SARTHI patterns:** `WorkspaceCard`, `WorkspaceSwitcher`, `MemberCard`,
  `TaskCard`, `TaskStatus`, `TaskPriority`, `TaskAssignee`, `CommentBox`,
  `ActivityFeed`, and `NotificationItem`.

See the live examples at [`/ui`](http://localhost:3000/ui) and the component
source in [`components/ui`](./components/ui).

## API routing

`next.config.ts` rewrites requests matching `/api/:path*` to
`https://sarthi-be.onrender.com/api/:path*`. Update that rewrite destination in
`next.config.ts` if the frontend needs to use a different backend.

## Project structure

```text
app/
  (auth)/            Login and registration routes
  ui/                Component guide and interactive showcase
  globals.css        Global styles and theme tokens
  page.tsx            Landing page
components/
  ui/                Shared components grouped by purpose
  LoginForm.tsx       Demo authentication form
public/               Static assets and brand imagery
```
