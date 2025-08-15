import Button from "./ui/button";

export default function Hero() {
  return (
    <section className="relative">
      <div className="container-max pt-12 pb-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-block rounded-full bg-brand-100 text-brand-700 px-3 py-1 text-xs font-semibold">
              Open to Work
            </span>
            <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight text-slate-900">
              Putra Fisabil Muhammad
              <span className="block text-brand-600">
                Data Analyst · Data Scientist
              </span>
            </h1>
            <p className="mt-4 text-slate-600 max-w-xl">
              Data-driven professional skilled in Python, SQL, ML, and data
              storytelling. Passionate about turning messy data into actionable
              insights that drive business outcomes.
            </p>
            <div className="mt-6 flex gap-3">
              <Button as="a" href="#projects">
                See Projects
              </Button>
              <Button
                as="a"
                href="/cv.pdf"
                className="bg-white text-slate-900 border border-slate-200 hover:bg-slate-50"
              >
                Download CV
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-brand-200 via-white to-brand-100 shadow-soft" />
          </div>
        </div>
      </div>
    </section>
  );
}
