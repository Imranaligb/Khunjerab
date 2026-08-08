import Image from "next/image";
import Link from "next/link";
import { sections } from "@/lib/mock-data";

function formattedDate() {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());
}

export default function Header() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      {/* Utility bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs text-neutral-600 sm:px-6">
        <span className="hidden sm:inline">{formattedDate()}</span>
        <span className="italic sm:hidden">Truth. Clarity. Every day.</span>
        <div className="flex items-center gap-4">
          <Link href="/newsletter" className="hover:underline">
            Newsletters
          </Link>
          <Link href="/signin" className="hover:underline">
            Sign In
          </Link>
          <Link
            href="/subscribe"
            className="rounded-sm bg-neutral-900 px-3 py-1.5 font-semibold text-white hover:bg-neutral-700"
          >
            Subscribe
          </Link>
        </div>
      </div>

      {/* Masthead */}
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-1 px-4 py-4 sm:px-6">
        <Link href="/" className="inline-block">
          <Image
            src="/logo.png"
            alt="The Khunjerab Post"
            width={340}
            height={112}
            preload
            className="h-auto w-[220px] sm:w-[300px]"
          />
        </Link>
        <p className="hidden text-xs italic text-neutral-500 sm:block">
          Independent journalism from the top of the world
        </p>
      </div>

      {/* Primary nav */}
      <nav className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-7xl items-center gap-5 overflow-x-auto px-4 py-2.5 text-[13px] font-semibold text-neutral-800 sm:px-6">
          <Link
            href="/"
            className="flex-shrink-0 text-red-700 hover:underline"
          >
            Today&apos;s Paper
          </Link>
          {sections.map((section) => (
            <Link
              key={section}
              href={`/section/${section.toLowerCase()}`}
              className="flex-shrink-0 hover:underline"
            >
              {section}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
