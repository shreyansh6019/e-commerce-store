"use client";

import Link from "next/link";

type Props = {
    error: Error;
    reset: () => void;
};

export default function GlobalError({ error, reset }: Props) {
    return (
        <div className="min-h-screen w-full bg-transparent">
            <div className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-4 py-12">
                <div className="w-full rounded-2xl bg-[var(--background)] border-2 border-[var(--header-background)] p-8 shadow-xl backdrop-blur-sm">
                    <div className="flex items-start gap-6">
                        <div className="min-w-0 flex-1">
                            <h1 className="text-2xl font-semibold text-[var(--text-color-hover)]">Something went wrong</h1>
                            <p className="mt-2 text-sm text-[var(--text-color-hover)]">
                                An unexpected error occurred. You can try to retry the action, go back to the homepage, or report the issue.
                            </p>

                            <div className="mt-4 flex flex-wrap items-center gap-3">
                                <button
                                    onClick={() => reset()}
                                    className="inline-flex items-center gap-2 rounded-md bg-[var(--header-background)] hover:bg-[var(--background)] hover:border-2 hover:border-[var(--header-background)] px-4 py-2 text-sm font-semibold text-[var(--background)] hover:text-[var(--header-background)] hover:brightness-95"
                                >
                                    Retry
                                </button>

                                <Link
                                    href="/"
                                    className="inline-flex items-center gap-2 rounded-md border-2 border-[var(--header-background)] bg-[var(--background)] hover:bg-[var(--header-background)] px-4 py-2 text-sm text-[var(--header-background)] hover:text-[var(--background)]"
                                >
                                    Home
                                </Link>

                                <a
                                    href={`mailto:help@yourdomain.com?subject=App%20Error&body=${encodeURIComponent(
                                        `${error?.message}\n\nStack:\n${(error?.stack ?? "").slice(0, 1000)}`
                                    )}`}
                                    className="ml-auto inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[var(--text-color-hover)]"
                                >
                                    Report
                                </a>
                            </div>
                            <details className="mt-4 rounded-md border border-[var(--text-color-hover)] bg-[var(--background)] p-3 text-xs text-[var(--text-color-hover)]">
                                <summary className="cursor-pointer">Error details</summary>
                                <pre className="mt-2 max-h-40 overflow-auto text-[12px] leading-tight text-rose-200">
                                    {error?.message}
                                    {error?.stack}
                                </pre>
                            </details>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}