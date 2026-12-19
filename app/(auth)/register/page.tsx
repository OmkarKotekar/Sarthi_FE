import Link from "next/link";

export default function RegisterPage() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12 text-foreground">
            <section className="w-full max-w-lg rounded-3xl border border-(--border) bg-(--surface) p-8 text-center shadow-xl shadow-black/5 sm:p-12">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-(--accent)">
                    SARTHI
                </p>
                <h1 className="mt-4 text-3xl font-semibold tracking-tight">
                    Account creation is coming soon
                </h1>
                <p className="mt-3 text-sm leading-6 text-(--muted)">
                    We&apos;re getting things ready. You can sign in if you
                    already have an account.
                </p>
                <Link
                    href="/login"
                    className="mt-8 inline-flex rounded-xl bg-(--accent) px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                >
                    Back to sign in
                </Link>
            </section>
        </main>
    );
}