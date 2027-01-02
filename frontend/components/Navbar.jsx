import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-neutral-300 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-base font-semibold text-neutral-900">
          Ledger
        </Link>

        <nav className="flex items-center gap-6 text-sm text-neutral-700">
          <Link href="/" className="hover:text-neutral-950">
            Home
          </Link>
          <Link href="/dashboard" className="hover:text-neutral-950">
            Dashboard
          </Link>
          <Link href="/about" className="hover:text-neutral-950">
            About
          </Link>
          <Link href="/login" className="hover:text-neutral-950">
            Login
          </Link>
        </nav>

        <Link
          href="/login"
          aria-label="Profile or menu"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-400 text-xs font-medium text-neutral-900 hover:bg-neutral-100"
        >
          U
        </Link>
      </div>
    </header>
  );
}