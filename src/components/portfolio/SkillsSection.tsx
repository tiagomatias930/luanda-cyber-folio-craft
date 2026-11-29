import { useState } from "react";
import { Lang, SKILL_GROUPS, UI_COPY } from "@/data/portfolio";

interface SkillsSectionProps {
  lang: Lang;
}

export function SkillsSection({ lang }: SkillsSectionProps) {
  const [activeId, setActiveId] = useState(SKILL_GROUPS[0].id);
  const t = UI_COPY[lang].skills;
  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0];

  return (
    <section id="skills" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-[640px]">
          <div className="text-[13px] font-semibold uppercase tracking-[0.077em] text-electric-cobalt">
            {t.eyebrow}
          </div>
          <h2 className="mt-2 text-[32px] md:text-[40px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink-charcoal">
            {t.title}
          </h2>
          <p className="mt-3 text-[16px] text-slate-gray">{t.subtitle}</p>
        </div>

        {/* Dock Tab Bar: pill active indicator only, no borders/underlines */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label={t.title}
        >
          {SKILL_GROUPS.map((group) => {
            const isActive = group.id === activeId;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(group.id)}
                className={`rounded-pill px-4 py-2 text-[15px] font-medium transition-colors ${
                  isActive
                    ? "bg-pure-white text-ink-charcoal shadow-subtle"
                    : "bg-transparent text-slate-gray hover:text-ink-charcoal"
                }`}
              >
                {group.tabLabel[lang]}
              </button>
            );
          })}
        </div>

        {/* Active Skill Panel */}
        <div className="mt-6 dock-card p-6 md:p-8">
          <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="text-[20px] font-semibold text-ink-charcoal">
                {activeGroup.title[lang]}
              </h3>
              <p className="mt-1 text-[14px] text-slate-gray">
                {activeGroup.subtitle[lang]}
              </p>

              <div className="mt-6 space-y-4">
                {activeGroup.bars.map((bar) => (
                  <div key={bar.name}>
                    <div className="flex items-center justify-between text-[14px]">
                      <span className="font-medium text-ink-charcoal">{bar.name}</span>
                      <span className="text-[13px] text-slate-gray">
                        {bar.level[lang]} · {bar.percent}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-pill bg-hairline">
                      <div
                        className="h-full rounded-pill bg-electric-cobalt transition-all duration-300"
                        style={{ width: `${bar.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-card border border-hairline bg-surface-ivory p-5">
              <div className="text-[13px] font-semibold uppercase tracking-[0.06em] text-slate-gray">
                {lang === "pt" ? "Ferramentas & Ecossistema" : "Tools & Ecosystem"}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeGroup.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-tag border border-hairline bg-pure-white px-3 py-1.5 text-[13px] font-medium text-ink-charcoal"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
