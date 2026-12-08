import { Suspense } from 'react';
import SchoolProjectList from '@/components/SchoolProjectList';

export const instant = false;

export default function SchoolProjectsPage() {
  return (
    <main>
      <h1 className="text-3xl font-bold">School Projects</h1>

      <p className="mt-4">
        Explore my academic and school projects.
      </p>

      <Suspense
        fallback={
          <section className="mt-6 animate-pulse space-y-4">
            <div className="h-7 w-64 rounded bg-slate-200" />
            <div className="h-4 w-full rounded bg-slate-200" />
            <div className="h-4 w-3/4 rounded bg-slate-200" />
          </section>
        }
      >
        <SchoolProjectList />
      </Suspense>
    </main>
  );
}