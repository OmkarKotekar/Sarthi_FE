import Image from "next/image";

function BrandMark({ preload = false }: { preload?: boolean }) {
  return (
    <a
      href="#top"
      aria-label="SARTHI home"
      className="inline-flex shrink-0 rounded-xl ring-1 ring-(--border)"
    >
      <Image
        src="/sarthi-logo-v2.png"
        alt="SARTHI — One platform. Everything in sync."
        width={1152}
        height={768}
        preload={preload}
        sizes="(max-width: 640px) 144px, 192px"
        className="h-auto w-36 rounded-xl sm:w-48"
      />
    </a>
  );
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
    >
      {diagonal ? (
        <path
          d="M5 15 15 5M6 5h9v9"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      ) : (
        <path
          d="M3.5 10h12m-5-5 5 5-5 5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      )}
    </svg>
  );
}

const workspaceMembers = [
  { initials: "AM", color: "bg-(--surface-elevated)" },
  { initials: "JK", color: "bg-(--border)" },
  { initials: "SL", color: "bg-(--surface-elevated)" },
  { initials: "＋", color: "bg-(--surface)" },
];

export default function Home() {
  return (
    <main id="top" className="overflow-hidden bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 sm:px-10 lg:px-14">
        <BrandMark preload />
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 text-sm text-(--muted) md:flex"
        >
          <a className="transition-colors hover:text-foreground" href="#platform">
            The platform
          </a>
          <a className="transition-colors hover:text-foreground" href="#workspaces">
            Workspaces
          </a>
          <a className="transition-colors hover:text-foreground" href="#vision">
            Our vision
          </a>
        </nav>
        <a
          href="#get-started"
          className="group inline-flex items-center gap-2 rounded-full bg-(--accent) px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-(--accent-hover)"
        >
          Get started <ArrowIcon diagonal />
        </a>
      </header>

      <section className="relative mx-auto grid min-h-165 w-full max-w-7xl items-center gap-12 px-6 pb-20 pt-12 sm:px-10 md:pb-24 lg:grid-cols-[1.02fr_0.98fr] lg:px-14 lg:pt-14">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3.5 py-2 text-xs font-medium tracking-wide text-(--muted)">
            <span className="h-2 w-2 rounded-full bg-(--accent)" />
            A more connected way to live and work
          </div>
          <h1 className="text-[clamp(3.35rem,7.1vw,6.6rem)] font-medium leading-[0.98] tracking-[-0.075em]">
            Everything
            <br />
            that matters,
            <br />
            <span className="font-serif font-normal italic text-(--accent)">
              in sync.
            </span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-(--muted) sm:text-xl">
            One thoughtful place for your plans, your people, and all the
            moving parts of everyday life.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#get-started"
              className="inline-flex items-center gap-3 rounded-full bg-(--accent) px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-(--accent-hover)"
            >
              Find your flow <ArrowIcon />
            </a>
            <a
              href="#platform"
              className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-(--muted) transition-colors hover:text-foreground"
            >
              See what’s possible <ArrowIcon diagonal />
            </a>
          </div>
          <div className="mt-12 flex items-center gap-3 text-sm text-(--muted)">
            <div className="flex -space-x-2">
              {workspaceMembers.slice(0, 3).map((member) => (
                <span
                  key={member.initials}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-background text-[10px] font-semibold text-foreground ${member.color}`}
                >
                  {member.initials}
                </span>
              ))}
            </div>
            <span>For the life you share, and the work you do.</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-142.5 lg:ml-auto">
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-(--accent) opacity-10 blur-3xl" />
          <div className="absolute -bottom-12 -left-8 h-56 w-56 rounded-full bg-(--surface-elevated) blur-3xl" />
          <div className="relative rounded-[30px] border border-(--border) bg-(--surface) p-3 shadow-[0_32px_90px_-42px_rgba(0,0,0,0.28)] sm:p-4">
            <div className="flex items-center justify-between border-b border-(--border) px-3 pb-3.5 pt-1">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-(--accent)" />
                <span className="text-[11px] font-semibold tracking-[0.15em] text-foreground">
                  SARTHI
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-(--border)" />
                <span className="h-2 w-2 rounded-full bg-(--border)" />
                <span className="h-2 w-2 rounded-full bg-(--border)" />
              </div>
            </div>
            <div className="grid min-h-97.5 grid-cols-[116px_1fr] sm:grid-cols-[145px_1fr]">
              <aside className="border-r border-(--border) px-2.5 py-4 sm:px-3.5">
                <p className="px-2 text-[9px] font-semibold uppercase tracking-[0.13em] text-(--muted)">
                  Your spaces
                </p>
                <div className="mt-3 space-y-1">
                  <div className="flex items-center gap-2 rounded-lg bg-(--surface-elevated) px-2 py-2 text-[10px] font-medium text-foreground sm:text-[11px]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-(--accent) text-[9px] text-background">
                      ◈
                    </span>
                    My day
                  </div>
                  <div className="flex items-center gap-2 px-2 py-2 text-[10px] text-(--muted) sm:text-[11px]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-(--border) text-[9px] text-foreground">
                      ♡
                    </span>
                    Home
                  </div>
                  <div className="flex items-center gap-2 px-2 py-2 text-[10px] text-(--muted) sm:text-[11px]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-(--border) text-[9px] text-foreground">
                      ✳
                    </span>
                    Studio team
                  </div>
                </div>
                <div className="mt-7 border-t border-(--border) pt-4">
                  <p className="px-2 text-[9px] font-semibold uppercase tracking-[0.13em] text-(--muted)">
                    Your day
                  </p>
                  <div className="mt-3 space-y-3 px-2">
                    <div className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-(--accent)" />
                      <span className="text-[9px] leading-4 text-(--muted)">
                        Plan the week
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-(--border)" />
                      <span className="text-[9px] leading-4 text-(--muted)">
                        Pick up groceries
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-(--border)" />
                      <span className="text-[9px] leading-4 text-(--muted)">
                        Team check-in
                      </span>
                    </div>
                  </div>
                </div>
              </aside>

              <div className="min-w-0 px-3.5 py-4 sm:px-5 sm:py-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[9px] text-(--muted)">MONDAY, MAY 19</p>
                    <h2 className="mt-1 text-[17px] font-medium tracking-tight text-foreground sm:text-xl">
                      A little more in sync.
                    </h2>
                  </div>
                  <div className="flex -space-x-1.5 pt-1">
                    {workspaceMembers.slice(0, 3).map((member) => (
                      <span
                        key={member.initials}
                        className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-(--surface) text-[7px] font-semibold text-foreground ${member.color}`}
                      >
                        {member.initials}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-(--surface-elevated) p-3">
                    <p className="text-[9px] text-(--muted)">Personal</p>
                    <p className="mt-1.5 text-[11px] font-medium text-foreground">
                      Make room to recharge
                    </p>
                    <div className="mt-3 h-1 rounded-full bg-(--border)">
                      <div className="h-1 w-2/3 rounded-full bg-(--accent)" />
                    </div>
                  </div>
                  <div className="rounded-xl bg-(--surface-elevated) p-3">
                    <p className="text-[9px] text-(--muted)">Together</p>
                    <p className="mt-1.5 text-[11px] font-medium text-foreground">
                      Sunday dinner plans
                    </p>
                    <div className="mt-3 flex items-center gap-1 text-[9px] text-(--muted)">
                      <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" />
                      3 people in the loop
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-(--border) bg-(--surface) p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-medium text-foreground">
                      Coming up
                    </p>
                    <p className="text-[9px] text-(--muted)">Today</p>
                  </div>
                  <div className="mt-3 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 text-[9px] text-(--muted)">10:30</div>
                      <div className="h-7 w-0.5 rounded-full bg-(--accent)" />
                      <div>
                        <p className="text-[9px] font-medium text-foreground">
                          Focus time
                        </p>
                        <p className="mt-0.5 text-[8px] text-(--muted)">
                          Just for you
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 text-[9px] text-(--muted)">13:00</div>
                      <div className="h-7 w-0.5 rounded-full bg-(--border)" />
                      <div>
                        <p className="text-[9px] font-medium text-foreground">
                          Lunch with the team
                        </p>
                        <p className="mt-0.5 text-[8px] text-(--muted)">
                          Studio team · 4 people
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 text-[9px] text-(--muted)">17:30</div>
                      <div className="h-7 w-0.5 rounded-full bg-(--border)" />
                      <div>
                        <p className="text-[9px] font-medium text-foreground">
                          Pick up the kids
                        </p>
                        <p className="mt-0.5 text-[8px] text-(--muted)">
                          Home
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-(--surface-elevated) px-3 py-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-(--accent) text-[10px] text-background">
                    ↗
                  </span>
                  <p className="text-[9px] text-(--muted)">
                    The week is coming together.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-(--border) bg-(--surface) px-4 py-3 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.18)] sm:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-(--surface-elevated) text-lg text-(--accent)">
              ✓
            </span>
            <div>
              <p className="text-[11px] font-medium text-foreground">
                Nothing gets lost
              </p>
              <p className="mt-0.5 text-[9px] text-(--muted)">
                All your worlds, one view
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="platform"
        className="border-y border-(--border) bg-background px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--accent)">
            One platform. Everything in sync.
          </p>
          <div className="mt-5 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <h2 className="max-w-xl text-4xl font-medium leading-tight tracking-[-0.055em] sm:text-5xl">
              Life doesn’t happen in silos. Why should your tools?
            </h2>
            <p className="max-w-xl text-base leading-7 text-(--muted) md:justify-self-end">
              SARTHI brings your plans, conversations and responsibilities
              into one calm, connected space—so you can spend less time
              keeping track and more time being there.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-(--border) bg-(--surface) p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--surface-elevated) text-lg text-(--accent)">
                ◈
              </span>
              <h3 className="mt-6 text-lg font-medium tracking-tight">
                Your whole life, together
              </h3>
              <p className="mt-2 text-sm leading-6 text-(--muted)">
                Give personal plans, family rhythms and work their own space,
                without letting the important things fall between them.
              </p>
            </article>
            <article className="rounded-2xl border border-(--border) bg-(--surface) p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--surface-elevated) text-lg text-(--accent)">
                ♡
              </span>
              <h3 className="mt-6 text-lg font-medium tracking-tight">
                Better, together
              </h3>
              <p className="mt-2 text-sm leading-6 text-(--muted)">
                Share the load, keep everyone in the loop and make room for
                collaboration that feels natural—not like another meeting.
              </p>
            </article>
            <article className="rounded-2xl border border-(--border) bg-(--surface) p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--surface-elevated) text-lg text-(--accent)">
                ✳
              </span>
              <h3 className="mt-6 text-lg font-medium tracking-tight">
                A little more clarity
              </h3>
              <p className="mt-2 text-sm leading-6 text-(--muted)">
                See what needs attention, what’s coming next and who’s doing
                what—all in a place that makes sense to you.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        id="workspaces"
        className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 sm:px-10 sm:py-24 md:grid-cols-[0.85fr_1.15fr] md:items-center lg:px-14"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--accent)">
            Room for every part of you
          </p>
          <h2 className="mt-5 max-w-lg text-4xl font-medium leading-tight tracking-[-0.055em] sm:text-5xl">
            One you. Many worlds. All connected.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-(--muted)">
            Create a workspace for whatever matters to you. Each one has its
            own people and priorities, while still feeling part of your
            bigger picture.
          </p>
          <a
            href="#get-started"
            className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-(--accent) transition-colors hover:text-(--accent-hover)"
          >
            Imagine your spaces <ArrowIcon />
          </a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <article className="rounded-2xl border border-(--border) bg-(--surface) p-6 sm:p-7">
            <span className="text-2xl text-(--accent)">☼</span>
            <p className="mt-8 text-xs font-medium uppercase tracking-[0.15em] text-(--muted)">
              Just for you
            </p>
            <h3 className="mt-2 text-xl font-medium tracking-tight">
              Your personal space
            </h3>
            <p className="mt-2 text-sm leading-6 text-(--muted)">
              Make time for your goals, routines and all the little things
              that make a day yours.
            </p>
          </article>
          <article className="rounded-2xl border border-(--border) bg-(--surface-elevated) p-6 sm:mt-10 sm:p-7">
            <span className="text-2xl text-(--accent)">⌂</span>
            <p className="mt-8 text-xs font-medium uppercase tracking-[0.15em] text-(--muted)">
              Life at home
            </p>
            <h3 className="mt-2 text-xl font-medium tracking-tight">
              Your family space
            </h3>
            <p className="mt-2 text-sm leading-6 text-(--muted)">
              Share the everyday, divide responsibilities and make plans as
              a family.
            </p>
          </article>
          <article className="rounded-2xl border border-(--border) bg-(--surface) p-6 sm:p-7">
            <span className="text-2xl text-(--accent)">✳</span>
            <p className="mt-8 text-xs font-medium uppercase tracking-[0.15em] text-(--muted)">
              Better as a team
            </p>
            <h3 className="mt-2 text-xl font-medium tracking-tight">
              Your work space
            </h3>
            <p className="mt-2 text-sm leading-6 text-(--muted)">
              Bring people together around shared work, clear ownership and
              progress everyone can see.
            </p>
          </article>
          <div className="flex min-h-48 flex-col justify-between rounded-2xl border border-(--border) bg-(--surface-elevated) p-6 text-foreground sm:mt-10 sm:p-7">
            <p className="max-w-50 text-lg leading-7 tracking-tight text-foreground">
              Your life doesn’t fit a template. Your space shouldn’t either.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-(--muted)">Make it yours</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-(--accent) text-background">
                <ArrowIcon diagonal />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="vision" className="bg-(--surface) px-6 py-20 text-foreground sm:px-10 sm:py-24 lg:px-14">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_0.8fr] md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--accent)">
              More than getting things done
            </p>
            <h2 className="mt-5 max-w-2xl text-4xl font-medium leading-tight tracking-[-0.055em] sm:text-5xl">
              Less managing your life. More living it.
            </h2>
          </div>
          <div className="md:justify-self-end">
            <p className="max-w-lg text-base leading-7 text-(--muted)">
              We believe being organized shouldn’t mean juggling more apps.
              SARTHI is here to make the busy parts feel lighter—and help
              people show up for what matters.
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm font-medium text-foreground">
              <span className="h-px w-8 bg-(--accent)" />
              One platform. Everything in sync.
            </div>
          </div>
        </div>
      </section>

      <section id="get-started" className="px-6 py-20 sm:px-10 sm:py-24 lg:px-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[28px] border border-(--border) bg-(--surface-elevated) px-7 py-10 sm:px-12 sm:py-14 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--accent)">
              Make space for what matters
            </p>
            <h2 className="mt-4 max-w-2xl text-4xl font-medium leading-tight tracking-[-0.055em] sm:text-5xl">
              Your life, a little more in sync.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-(--muted)">
              Bring your people and priorities together. There’s room for all
              of it here.
            </p>
          </div>
          <a
            href="/register"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-(--accent) px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-(--accent-hover)"
          >
            Discover SARTHI <ArrowIcon />
          </a>
        </div>
      </section>

      <footer className="border-t border-(--border) px-6 py-7 sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <BrandMark />
          <p className="text-xs text-(--muted)">
            A little more together, a little less to keep track of.
          </p>
          <p className="text-xs text-(--muted)">
            © SARTHI
          </p>
        </div>
      </footer>
    </main>
  );
}
