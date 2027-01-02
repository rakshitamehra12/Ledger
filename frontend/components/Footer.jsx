import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-300 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-neutral-600 sm:flex-row">
        <p>© 2027 Ledger. All rights reserved.</p>

        <div className="flex items-center gap-5">
          <Link href="/" className="hover:text-neutral-900">
            Home
          </Link>
          <Link href="/dashboard" className="hover:text-neutral-900">
            Dashboard
          </Link>
          <Link href="/about" className="hover:text-neutral-900">
            About
          </Link>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="rounded border border-neutral-300 px-2 py-1">GH</span>
          <span className="rounded border border-neutral-300 px-2 py-1">IN</span>
          <span className="rounded border border-neutral-300 px-2 py-1">X</span>
        </div>
      </div>
    </footer>
  );
}