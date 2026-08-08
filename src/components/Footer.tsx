import Image from "next/image";
import Link from "next/link";
import { sections } from "@/lib/mock-data";

const columns: { title: string; links: string[] }[] = [
  {
    title: "The Khunjerab Post",
    links: ["About Us", "Newsroom Policies", "Careers", "Contact Us"],
  },
  {
    title: "Get The Post",
    links: ["Subscribe", "Gift Subscriptions", "Newsletters", "Mobile App"],
  },
  {
    title: "Sections",
    links: sections.slice(0, 4),
  },
  {
    title: "Terms",
    links: ["Terms of Service", "Privacy Policy", "Cookie Settings", "Print Products"],
  },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-neutral-300 bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-wide text-white">
                {col.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-sm hover:underline">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-neutral-800 pt-6 sm:flex-row sm:justify-between">
          <Image
            src="/logo.png"
            alt="The Khunjerab Post"
            width={180}
            height={60}
            className="h-auto w-[140px] invert"
          />
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} The Khunjerab Post. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
