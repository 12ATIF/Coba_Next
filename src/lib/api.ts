import { Project } from "./types";

const BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";
const DEFAULT_LOCALE = process.env.NEXT_PUBLIC_DEFAULT_LOCALE || "id";

export async function fetchProjects(params?: {
  locale?: string;
  status?: string;
  tag?: string;
  tech?: string;
  search?: string;
}): Promise<Project[]> {
  const p = new URLSearchParams();
  p.set("locale", params?.locale || DEFAULT_LOCALE);
  if (params?.status) p.set("status", params.status);
  if (params?.tag) p.set("tag", params.tag);
  if (params?.tech) p.set("tech", params.tech);
  if (params?.search) p.set("search", params.search);
  const res = await fetch(`${BASE}/projects?${p.toString()}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
}

export async function fetchProjectBySlug(
  slug: string,
  locale?: string
): Promise<Project | null> {
  // API belum ada GET by slug → ambil list lalu cari slug yang cocok
  const list = await fetchProjects({ locale });
  return list.find((p) => p.slug === slug) || null;
}
