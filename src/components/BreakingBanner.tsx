import Link from "next/link";
import type { Article } from "@/lib/mock-data";

export default function BreakingBanner({ article }: { article: Article }) {
  return (
    <div className="border-b border-red-800 bg-red-700 text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6">
        <span className="flex-shrink-0 rounded-sm bg-white px-1.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-red-700">
          Breaking
        </span>
        <Link
          href={`/article/${article.slug}`}
          className="truncate text-sm font-semibold hover:underline"
        >
          {article.headline}
        </Link>
      </div>
    </div>
  );
}
