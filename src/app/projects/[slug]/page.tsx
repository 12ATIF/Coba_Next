import { fetchProjectBySlug } from "@/lib/api";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const proj = await fetchProjectBySlug(params.slug);
  if (!proj) return { title: "Project Not Found" };
  return {
    title: `${proj.title} – Portfolio`,
    description: proj.summary || undefined,
  };
}

export default async function ProjectDetail({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { locale?: string };
}) {
  const proj = await fetchProjectBySlug(params.slug, searchParams.locale);
  if (!proj) notFound();

  return (
    <main className="container-max py-10">
      <div className="max-w-3xl">
        <a href="/" className="text-sm text-brand-700">
          ← Back to projects
        </a>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">{proj.title}</h1>
        <p className="mt-2 text-slate-600">{proj.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {proj.tags.map((t) => (
            <span
              key={t}
              className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full"
            >
              {t}
            </span>
          ))}
          {proj.techs.map((t) => (
            <span
              key={t}
              className="text-xs bg-brand-50 text-brand-800 px-3 py-1 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {proj.links.map((l) => (
            <a
              key={l.id}
              href={l.url}
              target="_blank"
              className="inline-flex items-center gap-2 text-brand-700 hover:underline"
              rel="noreferrer"
            >
              {l.label} →
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
