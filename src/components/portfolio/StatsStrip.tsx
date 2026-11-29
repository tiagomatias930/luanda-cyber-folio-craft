import { Lang, UI_COPY } from "@/data/portfolio";

interface StatsStripProps {
  lang: Lang;
}

export function StatsStrip({ lang }: StatsStripProps) {
  const stats = UI_COPY[lang].stats;

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="dock-ivory-card p-6">
              <div className="text-[13px] font-medium uppercase tracking-[0.06em] text-slate-gray">
                {stat.label}
              </div>
              <div
                className={`mt-3 text-[40px] md:text-[48px] font-semibold leading-[1.1] tracking-tight ${
                  stat.tone === "violet" ? "text-vivid-violet" : "text-electric-cobalt"
                }`}
              >
                {stat.value}
              </div>
              <p className="mt-2 text-[14px] text-slate-gray">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
