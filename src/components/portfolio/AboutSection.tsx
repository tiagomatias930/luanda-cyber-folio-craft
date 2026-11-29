import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Languages,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { CERTIFICATIONS, EDUCATION, Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = UI_COPY[lang].about;
  const metaIcons = [MapPin, Phone, Mail, Languages];

  return (
    <section id="about" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid gap-10 lg:grid-cols-[400px_1fr] lg:items-start">
          {/* Left column: Photo + Metadata */}
          <div className="space-y-4">
            <div className="dock-card p-3">
              <div className="overflow-hidden rounded-card bg-surface-ivory shadow-screenshot">
                <img
                  src={PROFILE.aboutPhoto}
                  alt={PROFILE.name}
                  className="h-[320px] w-full object-cover"
                />
              </div>
            </div>

            <div className="dock-card p-6 space-y-3">
              {t.meta.map((row, idx) => {
                const Icon = metaIcons[idx] ?? MapPin;
                const isEmail = row.value.includes("@");
                const isPhone = row.value.startsWith("+");
                return (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-4 border-b border-hairline pb-3 last:border-b-0 last:pb-0 text-[14px]"
                  >
                    <span className="inline-flex items-center gap-2 font-medium text-slate-gray shrink-0">
                      <Icon className="h-4 w-4 text-slate-gray" />
                      {row.label}
                    </span>
                    {isEmail ? (
                      <a
                        href={`mailto:${row.value}`}
                        className="text-right font-medium text-cerulean hover:underline break-all"
                      >
                        {row.value}
                      </a>
                    ) : isPhone ? (
                      <a
                        href={`tel:${row.value.replace(/\s+/g, "")}`}
                        className="text-right font-medium text-cerulean hover:underline"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <span className="text-right font-medium text-ink-charcoal">
                        {row.value}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Bio + Academic Education + Certifications */}
          <div className="space-y-8">
            <div>
              <div className="text-[13px] font-semibold uppercase tracking-[0.077em] text-electric-cobalt">
                {t.eyebrow}
              </div>
              <h2 className="mt-2 text-[32px] md:text-[40px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-charcoal">
                {t.title}
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.6] text-ink-charcoal/85">
                <p>{t.p1}</p>
                <p>{t.p2}</p>
                <p>{t.p3}</p>
              </div>
              <div className="mt-6">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-electric-cobalt hover:underline"
                >
                  <span>{lang === "pt" ? "Vamos conversar" : "Let's talk"}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Academic Education Card */}
              <div className="dock-card p-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[18px] font-semibold text-ink-charcoal">
                      {t.eduTitle}
                    </h3>
                    <p className="text-[13px] text-slate-gray">{t.eduSubtitle}</p>
                  </div>
                  <img
                    src="/42.png"
                    alt="42 Luanda"
                    className="h-8 w-8 rounded-tag object-contain"
                  />
                </div>

                <div className="mt-5 space-y-3">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-tag border border-hairline bg-surface-ivory p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          {edu.current ? (
                            <Circle className="mt-0.5 h-4 w-4 text-electric-cobalt shrink-0" />
                          ) : (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 text-forest shrink-0" />
                          )}
                          <div>
                            <div className="text-[14px] font-semibold text-ink-charcoal">
                              {edu.institution}
                            </div>
                            <div className="text-[13px] text-slate-gray">
                              {edu.degree[lang]}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[12px] text-slate-gray pl-6">
                        <span>{edu.period[lang]}</span>
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications Card */}
              <div className="dock-card p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[18px] font-semibold text-ink-charcoal">
                    {t.certTitle}
                  </h3>
                  <Award className="h-5 w-5 text-vivid-violet" />
                </div>
                <div className="mt-4 space-y-2.5">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.name}
                      className="flex items-start justify-between gap-2 rounded-tag border border-hairline bg-surface-ivory px-3 py-2 text-[13px]"
                    >
                      <span className="font-medium text-ink-charcoal">{cert.name}</span>
                      <span className="shrink-0 rounded-tag bg-lavender-mist px-2 py-0.5 text-[11px] font-medium text-vivid-violet">
                        {cert.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
