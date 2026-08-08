export default function Newsletter() {
  return (
    <section className="mt-4 border border-neutral-300 bg-neutral-50 p-5">
      <h2 className="font-headline text-lg font-extrabold text-neutral-900">
        The Morning Briefing
      </h2>
      <p className="font-body mt-1 text-sm text-neutral-600">
        The day&apos;s top stories, delivered to your inbox every morning.
      </p>
      <form className="mt-3 flex gap-2">
        <input
          type="email"
          placeholder="Your email address"
          className="min-w-0 flex-1 border border-neutral-400 bg-white px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        />
        <button
          type="submit"
          className="flex-shrink-0 bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-700"
        >
          Sign up
        </button>
      </form>
    </section>
  );
}
