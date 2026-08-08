export default function MostReadSidebar({
  items,
}: {
  items: { headline: string; section: string }[];
}) {
  return (
    <aside className="border-t-4 border-neutral-900 pt-4">
      <h2 className="font-headline text-lg font-extrabold uppercase tracking-wide text-neutral-900">
        Most Read
      </h2>
      <ol className="mt-3 divide-y divide-neutral-200">
        {items.map((item, i) => (
          <li key={item.headline} className="flex gap-3 py-3">
            <span className="font-headline text-3xl font-extrabold text-neutral-300">
              {i + 1}
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-red-700">
                {item.section}
              </p>
              <p className="font-headline text-sm font-bold leading-snug text-neutral-900 hover:underline">
                {item.headline}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  );
}
