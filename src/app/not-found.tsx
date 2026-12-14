import Link from "next/link";
import { siteConfig } from "@/assets";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <span className="rounded-full bg-light-blue px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">
        404 — Page Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-heading sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-2 max-w-md text-sm text-body sm:text-base">
        Head back to the {siteConfig.displayName} home page to book your doorstep car wash.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
      >
        Back to Home
      </Link>
    </div>
  );
}
