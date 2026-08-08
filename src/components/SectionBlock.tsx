import Link from "next/link";
import type { Article } from "@/lib/mock-data";
import ArticleCard from "./ArticleCard";

export default function SectionBlock({
  title,
  stories,
}: {
  title: string;
  stories: Article[];
}) {
  const [first, ...rest] = stories;

  return (
    <section className="border-t border-neutral-300 py-8">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="font-headline text-2xl font-extrabold text-neutral-900">
          {title}
        </h2>
        <Link
          href={`/section/${title.toLowerCase()}`}
          className="text-xs font-semibold uppercase tracking-wide text-red-700 hover:underline"
        >
          More {title} →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {first && <ArticleCard article={first} size="large" />}
        <div className="divide-y divide-neutral-200 md:col-span-2 md:grid md:grid-cols-2 md:gap-x-8 md:divide-y-0">
          {rest.map((story) => (
            <ArticleCard key={story.slug} article={story} size="list" />
          ))}
        </div>
      </div>
    </section>
  );
}
