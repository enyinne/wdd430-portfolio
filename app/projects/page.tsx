import { Suspense } from 'react';

import ProjectSearch from '@/components/ProjectSearch';
import Pagination from '@/components/Pagination';

import {
  fetchFilteredProjects,
  fetchProjectsPages,
} from '@/lib/projects-db';

export const instant = false;

interface ProjectsPageProps {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
}

export default async function ProjectsPage({
  searchParams,
}: ProjectsPageProps) {
  const params = await searchParams;

  const query =
    typeof params.query === 'string'
      ? params.query.trim().slice(0, 100)
      : '';

  const rawPage =
    typeof params.page === 'string'
      ? params.page
      : '1';

  const parsedPage = /^[1-9]\d*$/.test(rawPage)
    ? Number(rawPage)
    : 1;

  const requestedPage = Number.isSafeInteger(parsedPage)
    ? parsedPage
    : 1;

  const totalPages = await fetchProjectsPages(query);

  const currentPage =
    totalPages > 0
      ? Math.min(requestedPage, totalPages)
      : 1;

  const projects = await fetchFilteredProjects(
    query,
    currentPage
  );

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">
        Projects Overview
      </h1>

      <p className="mt-4">
        Explore my open-source and school projects.
      </p>

      <div className="mt-6">
        <Suspense fallback={null}>
          <ProjectSearch />
        </Suspense>
      </div>

      <div className="mt-6 space-y-6">
        {projects.length > 0 ? (
          projects.map((project) => (
            <div key={project.id}>
              <h2 className="text-xl font-bold">
                {project.title}
              </h2>

              <p className="mt-2">
                {project.description}
              </p>

              <p className="mt-2">
                <strong>Type:</strong> {project.type}
              </p>

              <p className="mt-2">
                <strong>Technologies:</strong>{' '}
                {project.technologies.join(', ')}
              </p>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  View Project
                </a>
              )}
            </div>
          ))
        ) : (
          <p>No projects found.</p>
        )}
      </div>

      <Suspense fallback={null}>
        <Pagination totalPages={totalPages} />
      </Suspense>
    </main>
  );
}
