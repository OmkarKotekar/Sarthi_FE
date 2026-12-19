import Link from "next/link";

export default function DashboardPage() {
    return (
        <main className="min-h-dvh bg-background px-6 py-12 text-foreground sm:px-10">
            <section className="mx-auto w-full max-w-5xl rounded-3xl border border-(--border) bg-(--surface) p-8 shadow-xl sm:p-12">
                <p className="text-sm font-medium text-(--accent)">SARTHI</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Dashboard
                </h1>
                <p className="mt-3 text-(--muted)">
                    You’re signed in. Your workspace is ready.
                </p>
                <Link
                    href="/"
                    className="mt-8 inline-flex rounded-xl bg-(--accent) px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-(--accent-hover)"
                >
                    Go to home
                </Link>
            </section>
        </main>
    );
}
