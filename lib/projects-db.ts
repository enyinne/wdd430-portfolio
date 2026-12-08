import { sql } from '@vercel/postgres';

const ITEMS_PER_PAGE = 6;

export interface Project {
  id: number;
  title: string;
  description: string;
  type: 'opensource' | 'school';
  technologies: string[];
  link?: string;
}

export async function getProjects(
  type?: string | null
): Promise<Project[]> {
  if (type) {
    const { rows } = await sql<Project>`
      SELECT * FROM projects
      WHERE type = ${type}
      ORDER BY id
    `;
    return rows;
  }

  const { rows } = await sql<Project>`
    SELECT * FROM projects
    ORDER BY id
  `;

  return rows;
}

export async function getProjectById(
  id: number
): Promise<Project | null> {
  const { rows } = await sql<Project>`
    SELECT * FROM projects
    WHERE id = ${id}
  `;

  return rows[0] ?? null;
}

export async function fetchFilteredProjects(
  query: string,
  currentPage: number
): Promise<Project[]> {
  const searchTerm = query
    .trim()
    .slice(0, 100)
    .replace(/[%_\\]/g, '');

  const safePage =
    Number.isSafeInteger(currentPage) && currentPage > 0
      ? currentPage
      : 1;

  const offset = (safePage - 1) * ITEMS_PER_PAGE;

  const { rows } = await sql<Project>`
    SELECT * FROM projects
    WHERE
      ${searchTerm} = ''
      OR title ILIKE ${`%${searchTerm}%`}
      OR description ILIKE ${`%${searchTerm}%`}
      OR array_to_string(technologies, ', ') ILIKE ${`%${searchTerm}%`}
    ORDER BY id
    LIMIT ${ITEMS_PER_PAGE}
    OFFSET ${offset}
  `;

  return rows;
}

export async function fetchProjectsPages(
  query: string
): Promise<number> {
  const searchTerm = query
    .trim()
    .slice(0, 100)
    .replace(/[%_\\]/g, '');

  const { rows } = await sql<{ count: string }>`
    SELECT COUNT(*)::text AS count
    FROM projects
    WHERE
      ${searchTerm} = ''
      OR title ILIKE ${`%${searchTerm}%`}
      OR description ILIKE ${`%${searchTerm}%`}
      OR array_to_string(technologies, ', ') ILIKE ${`%${searchTerm}%`}
  `;

  const count = Number(rows[0]?.count ?? 0);

  return Math.ceil(count / ITEMS_PER_PAGE);
}