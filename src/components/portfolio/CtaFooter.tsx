import { ArrowRight, Mail } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface CtaFooterProps {
  lang: Lang;
}

export function CtaFooter({ lang }: CtaFooterProps) {
  const cta = UI_COPY[lang].cta;
  const footer = UI_COPY[lang].footer;
  const nav = UI_COPY[lang].nav;
  const cvHref = lang === "en" ? PROFILE.cvEn : PROFILE.cvPt;

  return (
    <>
      {/* Dock Gradient CTA Banner */}
      <section id="contact" className="dock-cta-banner border-t border-hairline py-20 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <div className="mx-auto max-w-[680px]">
            <h2 className="text-[36px] sm:text-[48px] md:text-[57px] font-semibold leading-[1.09] tracking-[-0.025em] text-ink-charcoal">
              {cta.title}
            </h2>
            <p className="mt-5 text-[17px] md:text-[18px] leading-[1.55] text-ink-charcoal/80">
              {cta.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${PROFILE.email}`} className="dock-btn-primary">
                <Mail className="h-4 w-4" />
                <span>{cta.primary}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="dock-btn-ghost"
              >
                <span>{cta.secondary}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-[14px] font-medium text-ink-charcoal/70">
              {PROFILE.email} · {PROFILE.phone}
            </p>
          </div>
        </div>
      </section>

      {/* Dock White Footer */}
      <footer className="border-t border-hairline bg-pure-white py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-1">
              <a href="#hero" className="text-xl font-semibold tracking-tight text-ink-charcoal">
                Tiago<span className="text-electric-cobalt">.</span>
              </a>
              <p className="mt-3 text-[14px] leading-[1.55] text-slate-gray">
                {footer.tagline}
              </p>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-ink-charcoal">
                {footer.navTitle}
              </h3>
              <ul className="mt-3 space-y-2 text-[14px] text-slate-gray">
                <li>
                  <a href="#about" className="hover:text-electric-cobalt transition-colors">
                    {nav.about}
                  </a>
                </li>
                <li>
                  <a href="#skills" className="hover:text-electric-cobalt transition-colors">
                    {nav.skills}
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-electric-cobalt transition-colors">
                    {nav.projects}
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-electric-cobalt transition-colors">
                    {nav.experience}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-ink-charcoal">
                {footer.socialTitle}
              </h3>
              <ul className="mt-3 space-y-2 text-[14px] text-slate-gray">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-electric-cobalt transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-electric-cobalt transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.googleDevs}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-electric-cobalt transition-colors"
                  >
                    Google Devs
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-ink-charcoal">
                {footer.resourcesTitle}
              </h3>
              <ul className="mt-3 space-y-2 text-[14px] text-slate-gray">
                <li>
                  <a href={cvHref} download className="hover:text-electric-cobalt transition-colors">
                    {nav.cv} (PDF)
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.certificationsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-electric-cobalt transition-colors"
                  >
                    {footer.certifications}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:text-electric-cobalt transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-hairline pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-steel-gray">
            <span>{footer.copyright}</span>
            <span>Sunlit Cream · Cobalt Pulse</span>
          </div>
        </div>
      </footer>
    </>
  );
}
