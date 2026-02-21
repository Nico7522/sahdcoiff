export default function ProduitsLoading() {
  return (
    <>
      <section className="bg-primary-dark py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="mx-auto h-10 w-48 animate-pulse rounded-lg bg-white/20" />
          <div className="mx-auto mt-4 h-5 w-96 max-w-full animate-pulse rounded-lg bg-white/10" />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-9 w-24 animate-pulse rounded-full bg-surface"
              />
            ))}
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="aspect-square animate-pulse bg-surface" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-16 animate-pulse rounded bg-surface" />
                  <div className="h-5 w-3/4 animate-pulse rounded bg-surface" />
                  <div className="h-4 w-full animate-pulse rounded bg-surface" />
                  <div className="h-6 w-20 animate-pulse rounded bg-surface" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
