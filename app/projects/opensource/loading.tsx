export default function Loading() {
  return (
    <main className="animate-pulse space-y-6 p-6">
      {/* Page heading */}
      <section className="space-y-4">
        <div className="h-9 w-72 rounded bg-slate-200" />
        <div className="h-4 w-80 rounded bg-slate-200" />
      </section>

      {/* Project card */}
      <section className="space-y-4">
        <div className="h-7 w-64 rounded bg-slate-200" />
        <div className="h-4 w-full rounded bg-slate-200" />
        <div className="h-4 w-3/4 rounded bg-slate-200" />
        <div className="h-4 w-56 rounded bg-slate-200" />
        <div className="h-4 w-32 rounded bg-slate-300" />
      </section>
    </main>
  );
}