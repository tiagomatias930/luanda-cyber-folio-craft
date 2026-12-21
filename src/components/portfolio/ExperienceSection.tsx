import { ArrowUpRight, Award, Briefcase } from "lucide-react";
import { EXPERIENCES, HIGHLIGHTS, Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface ExperienceSectionProps {
  lang: Lang;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const th = UI_COPY[lang].highlights;
  const te = UI_COPY[lang].experience;

  return (
    <section id="experience" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 space-y-16">
        {/* Highlights & Hackathons */}
        <div>
          <div className="max-w-[640px]">
            <div className="text-[13px] font-semibold uppercase tracking-[0.077em] text-vivid-violet">
              {th.eyebrow}
            </div>
            <h2 className="mt-2 text-[28px] md:text-[34px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink-charcoal">
              {th.title}
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="dock-ivory-card group flex flex-col justify-between p-5 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <span
                    className={`inline-block rounded-tag px-2.5 py-1 text-[11px] font-semibold ${
                      item.tone === "violet"
                        ? "bg-lavender-mist text-vivid-violet"
                        : item.tone === "forest"
                        ? "bg-forest/10 text-forest"
                        : "bg-powder-blue/60 text-deep-cobalt"
                    }`}
                  >
                    {item.badge[lang]}
                  </span>
                  <h3 className="mt-3 text-[15px] font-semibold leading-[1.4] text-ink-charcoal group-hover:text-electric-cobalt transition-colors">
                    {item.title[lang]}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-cerulean">
                  <span>{lang === "pt" ? "Ver destaque" : "View highlight"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Work Experience */}
        <div>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[640px]">
              <div className="text-[13px] font-semibold uppercase tracking-[0.077em] text-electric-cobalt">
                {te.eyebrow}
              </div>
              <h2 className="mt-2 text-[32px] md:text-[40px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink-charcoal">
                {te.title}
              </h2>
              <p className="mt-3 text-[16px] text-slate-gray">{te.subtitle}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="dock-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-2 text-[13px] font-medium text-electric-cobalt">
                        <Briefcase className="h-3.5 w-3.5 shrink-0" />
                        <span>{exp.period[lang]}</span>
                      </div>
                      <h3 className="mt-1.5 text-[20px] font-semibold text-ink-charcoal">
                        {exp.organization}
                      </h3>
                      <p className="text-[14px] font-medium text-ink-charcoal/80">
                        {exp.role[lang]}
                      </p>
                    </div>
                    {exp.logo && (
                      <div
                        className={`shrink-0 overflow-hidden rounded-tag border border-hairline px-2.5 py-1.5 flex items-center justify-center ${
                          exp.logoBg === "dark" ? "bg-[#121224]" : "bg-pure-white"
                        }`}
                      >
                        <img
                          src={exp.logo}
                          alt={exp.organization}
                          loading="lazy"
                          className="h-8 w-auto max-w-[96px] object-contain"
                        />
                      </div>
                    )}
                  </div>

                  <p className="mt-1 text-[13px] text-slate-gray">{exp.location[lang]}</p>

                  <ul className="mt-4 space-y-2 text-[14px] leading-[1.55] text-slate-gray">
                    {exp.bullets[lang].map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-electric-cobalt shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
