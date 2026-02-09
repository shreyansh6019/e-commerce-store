import { ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[81vh] w-full bg-transparent">
      <div className="mx-auto flex min-h-[81vh] max-w-4xl items-center justify-center px-4 py-12">
        <div className="w-full rounded-2xl bg-[var(--background)] border-2 border-[var(--header-background)] p-8 shadow-xl backdrop-blur-sm">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="flex h-15 w-15 items-center justify-center rounded-full bg-[var(--background)] border-[var(--header-background)] border-2 text-3xl font-bold text-slate-200">
                <ShieldAlert
                    className="fill-[var(--background)] text-[var(--header-background)]"
                />
            </div>

            <div>
              <h1 className="text-2xl font-semibold text-[var(--text-color-hover)]">Page not found</h1>
              <p className="mt-2 max-w-xl text-sm text-[var(--text-color-hover)]">
                We couldn’t find the page you were looking for. It might have been moved, renamed, or doesn’t exist.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="#"
                className="rounded-md bg-[var(--header-background)] hover:bg-[var(--background)] hover:border-2 hover:border-[var(--header-background)] px-4 py-2 text-sm text-[var(--background)] hover:bg-[var(--header-background)] font-semibold hover:brightness-95"
              >
                Return to Products
              </a>

              <a
                href="#"
                className="rounded-md border border-slate-700 bg-transparent px-4 py-2 text-sm text-[var(--text-color-hover)]"
              >
                Browse dashboard
              </a>
            </div>

            <div className="text-xs text-[var(--text-color-hover)]">If you think this is an error, contact support.</div>
          </div>
        </div>
      </div>
    </div>
  );
}