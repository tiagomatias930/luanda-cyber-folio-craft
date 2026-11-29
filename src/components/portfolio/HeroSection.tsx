import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface HeroSectionProps {
  lang: Lang;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = UI_COPY[lang].hero;
  const cvHref = lang === "en" ? PROFILE.cvEn : PROFILE.cvPt;

  return (
    <section id="hero" className="dock-hero-bg pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-pill border border-hairline bg-pure-white/90 px-4 py-1.5 text-[13px] font-medium text-ink-charcoal shadow-subtle">
            <span className="h-2 w-2 rounded-full bg-forest" />
            <span>{t.status}</span>
          </div>

          <h1 className="text-[44px] sm:text-[60px] lg:text-[84px] font-semibold tracking-[-0.03em] leading-[1.06] text-ink-charcoal">
            {t.headlineLine1}
            <br />
            <span className="text-ink-charcoal/85">{t.headlineLine2}</span>
          </h1>

          <p className="mt-6 max-w-[640px] text-[17px] md:text-[18px] leading-[1.55] text-slate-gray">
            {t.subtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={cvHref} download className="dock-btn-ghost">
              <Download className="h-4 w-4 text-ink-charcoal" />
              <span>{t.secondaryCta}</span>
            </a>
            <a href="#projects" className="dock-btn-primary">
              <span>{t.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-[14px] font-medium text-slate-gray">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-electric-cobalt"
            >
              GitHub
            </a>
            <span className="text-faint-gray">·</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-electric-cobalt"
            >
              LinkedIn
            </a>
            <span className="text-faint-gray">·</span>
            <a
              href={PROFILE.googleDevs}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-electric-cobalt"
            >
              Google Devs
            </a>
          </div>
        </div>

        {/* Soft Hero Showcase Card */}
        <div className="mx-auto mt-14 max-w-[920px] dock-card p-5 sm:p-6">
          <div className="grid items-center gap-6 md:grid-cols-[220px_1fr]">
            <div className="overflow-hidden rounded-card bg-lavender-mist/60 shadow-screenshot">
              <img
                src={PROFILE.heroPhoto}
                alt={PROFILE.name}
                className="h-[230px] w-full object-cover object-top"
              />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-tag bg-lavender-mist px-2.5 py-1 text-[12px] font-medium text-vivid-violet">
                  <Sparkles className="h-3.5 w-3.5" />
                  Next.js · React · React Native · Flutter · Node.js
                </span>
                <span className="inline-flex items-center gap-1 rounded-tag bg-surface-ivory border border-hairline px-2.5 py-1 text-[12px] font-medium text-slate-gray">
                  <MapPin className="h-3.5 w-3.5" />
                  {PROFILE.location}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-card border border-hairline bg-surface-ivory p-4">
                  <div className="text-[12px] font-medium text-slate-gray">
                    {lang === "pt" ? "Desenvolvimento" : "Development"}
                  </div>
                  <div className="mt-1 text-[15px] font-semibold text-ink-charcoal">
                    Web, Mobile &amp; QA
                  </div>
                </div>
                <div className="rounded-card border border-hairline bg-surface-ivory p-4">
                  <div className="text-[12px] font-medium text-slate-gray">
                    {lang === "pt" ? "Formação" : "Education"}
                  </div>
                  <div className="mt-1 text-[15px] font-semibold text-ink-charcoal">
                    42 Luanda · UAN
                  </div>
                </div>
                <div className="rounded-card border border-hairline bg-surface-ivory p-4">
                  <div className="text-[12px] font-medium text-slate-gray">
                    {lang === "pt" ? "Arquitetura & IA" : "Architecture & AI"}
                  </div>
                  <div className="mt-1 text-[15px] font-semibold text-ink-charcoal">
                    n8n · Docker · SOC
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
