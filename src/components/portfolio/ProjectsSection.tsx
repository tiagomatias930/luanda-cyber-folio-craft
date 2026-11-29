import { useState } from "react";
import { ArrowUpRight, Lock, PlayCircle, Shield, Terminal } from "lucide-react";
import {
  Lang,
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  UI_COPY,
} from "@/data/portfolio";

interface ProjectsSectionProps {
  lang: Lang;
}

function getBadgeClasses(tone: NonNullable<ProjectItem["badge"]>["tone"]) {
  switch (tone) {
    case "violet":
      return "bg-lavender-mist text-vivid-violet";
    case "forest":
      return "bg-forest/10 text-forest";
    case "cobalt":
      return "bg-powder-blue/60 text-deep-cobalt";
    default:
      return "bg-surface-ivory text-slate-gray border border-hairline";
  }
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [showAll, setShowAll] = useState(false);
  const t = UI_COPY[lang].projects;

  const filtered = PROJECTS.filter((project) => {
    if (category === "all") {
      return showAll ? true : Boolean(project.featured);
    }
    return project.category.includes(category);
  });

  return (
    <section id="projects" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[640px]">
            <div className="text-[13px] font-semibold uppercase tracking-[0.077em] text-electric-cobalt">
              {t.eyebrow}
            </div>
            <h2 className="mt-2 text-[32px] md:text-[40px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink-charcoal">
              {t.title}
            </h2>
            <p className="mt-3 text-[16px] text-slate-gray">{t.subtitle}</p>
          </div>

          {category === "all" && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="dock-btn-ghost self-start md:self-auto !py-2.5 !px-5 !text-[14px]"
            >
              {showAll ? t.showFeatured : t.showAll}
            </button>
          )}
        </div>

        {/* Category Tab Bar */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label={t.title}
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const isActive = cat.id === category;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategory(cat.id)}
                className={`rounded-pill px-4 py-2 text-[15px] font-medium transition-colors ${
                  isActive
                    ? "bg-pure-white text-ink-charcoal shadow-subtle"
                    : "bg-transparent text-slate-gray hover:text-ink-charcoal"
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="dock-card flex flex-col p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              {/* Screenshot Frame on soft Lavender-to-White wash */}
              <div className="relative overflow-hidden rounded-card bg-gradient-to-b from-lavender-mist/70 to-surface-ivory p-2.5">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-44 w-full rounded-[12px] object-cover shadow-screenshot"
                  />
                ) : (
                  <div className="flex h-44 w-full items-center justify-center rounded-[12px] bg-pure-white shadow-screenshot">
                    {project.iconFallback === "shield" ? (
                      <Shield className="h-10 w-10 text-electric-cobalt/70" />
                    ) : project.iconFallback === "lock" ? (
                      <Lock className="h-10 w-10 text-vivid-violet/70" />
                    ) : (
                      <Terminal className="h-10 w-10 text-slate-gray" />
                    )}
                  </div>
                )}

                {project.badge && (
                  <span
                    className={`absolute top-4 right-4 rounded-tag px-2.5 py-1 text-[11px] font-semibold tracking-wide ${getBadgeClasses(
                      project.badge.tone
                    )}`}
                  >
                    {project.badge.label[lang]}
                  </span>
                )}
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <h3 className="text-[20px] font-semibold leading-[1.3] text-ink-charcoal">
                  {project.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-slate-gray flex-1">
                  {project.description[lang]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techs.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-tag border border-hairline bg-surface-ivory px-2.5 py-1 text-[12px] font-medium text-ink-charcoal/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-hairline pt-4">
                  {project.links.length > 0 ? (
                    project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[14px] font-medium text-electric-cobalt hover:underline"
                      >
                        {link.kind === "video" && <PlayCircle className="h-4 w-4" />}
                        <span>{link.label[lang]}</span>
                        {link.kind !== "video" && <ArrowUpRight className="h-4 w-4" />}
                      </a>
                    ))
                  ) : (
                    <span className="text-[13px] font-medium text-steel-gray">
                      {t.unavailable}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
