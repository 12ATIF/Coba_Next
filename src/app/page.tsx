import Hero from "@/components/Hero";
import Filters from "@/components/Filters";
import ProjectCard from "@/components/ProjectCard";
import { fetchProjects } from "@/lib/api";

export default async function Page({
  searchParams,
}: {
  searchParams: {
    tag?: string;
    tech?: string;
    search?: string;
    locale?: string;
  };
}) {
  const { tag, tech, search, locale } = searchParams;
  const projects = await fetchProjects({ tag, tech, search, locale });

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags))).sort();
  const allTechs = Array.from(new Set(projects.flatMap((p) => p.techs))).sort();

  return (
    <main>
      <Hero />

      <section id="projects" className="container-max py-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured Work</h2>
          <span className="text-sm text-slate-500">
            {projects.length} projects
          </span>
        </div>
        <div className="mt-4">
          <Filters tags={allTags} techs={allTechs} />
        </div>
        <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>
      </section>

      <section id="about" className="container-max py-10">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h3 className="text-xl font-semibold">About</h3>
            <p className="mt-2 text-slate-600 leading-relaxed">
              Saya seorang data practitioner dengan pengalaman membangun
              pipeline ML end-to-end, EDA yang solid, dan dashboard yang
              menceritakan insight bisnis. Terbiasa kolaborasi lintas-fungsi dan
              komunikasi yang jelas agar keputusan berbasis data bisa dieksekusi
              cepat.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Core Skills</h3>
            <ul className="mt-2 text-sm text-slate-700 space-y-1 list-disc list-inside">
              <li>Python, SQL, Pandas, NumPy</li>
              <li>scikit-learn, XGBoost, PyTorch (CV)</li>
              <li>Streamlit, Tableau, Matplotlib</li>
              <li>Docker, Git, REST API</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
