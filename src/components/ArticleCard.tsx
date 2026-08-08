import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/mock-data";

type Size = "hero" | "large" | "medium" | "small" | "list";

export default function ArticleCard({
  article,
  size = "medium",
}: {
  article: Article;
  size?: Size;
}) {
  if (size === "list") {
    return (
      <Link
        href={`/article/${article.slug}`}
        className="group flex gap-3 py-3"
      >
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wide text-red-700">
            {article.section}
          </p>
          <h3 className="font-headline text-base font-bold leading-snug text-neutral-900 group-hover:underline">
            {article.headline}
          </h3>
        </div>
        <div className="relative h-16 w-24 flex-shrink-0 overflow-hidden">
          <Image
            src={article.image}
            alt=""
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
      </Link>
    );
  }

  const isHero = size === "hero";
  const isLarge = size === "large";

  return (
    <Link href={`/article/${article.slug}`} className="group block">
      <div
        className={`relative overflow-hidden bg-neutral-200 ${
          isHero ? "aspect-[16/10]" : isLarge ? "aspect-[16/10]" : "aspect-[3/2]"
        }`}
      >
        <Image
          src={article.image}
          alt=""
          fill
          sizes={isHero ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          preload={isHero}
        />
      </div>
      <div className="mt-3">
        <p className="text-[11px] font-bold uppercase tracking-wide text-red-700">
          {article.section}
        </p>
        <h3
          className={`font-headline font-bold leading-snug text-neutral-900 group-hover:underline ${
            isHero
              ? "mt-1 text-3xl md:text-4xl"
              : isLarge
              ? "mt-1 text-xl md:text-2xl"
              : "mt-1 text-lg"
          }`}
        >
          {article.headline}
        </h3>
        {article.dek && (isHero || isLarge) && (
          <p className="font-body mt-2 text-base leading-snug text-neutral-700 line-clamp-2">
            {article.dek}
          </p>
        )}
        <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500">
          {article.byline && <span>{article.byline}</span>}
          {article.byline && <span aria-hidden>·</span>}
          <span>{article.timeAgo}</span>
          {article.readTime && (
            <>
              <span aria-hidden>·</span>
              <span>{article.readTime}</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
