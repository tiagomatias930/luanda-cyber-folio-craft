import { useState } from "react";
import { Download, Globe, Menu, X } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang].nav;
  const cvHref = lang === "en" ? PROFILE.cvEn : PROFILE.cvPt;

  const navItems = [
    { href: "#hero", label: t.home },
    { href: "#about", label: t.about },
    { href: "#skills", label: t.skills },
    { href: "#projects", label: t.projects },
    { href: "#experience", label: t.experience },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-pure-white/95 backdrop-blur-md border-b border-hairline">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <a
          href="#hero"
          className="text-xl font-semibold tracking-tight text-ink-charcoal transition-opacity hover:opacity-80"
        >
          Tiago<span className="text-electric-cobalt">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-ink-charcoal/85 transition-colors hover:text-electric-cobalt"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleLang(lang === "pt" ? "en" : "pt")}
            className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-surface-ivory px-3.5 py-2 text-[13px] font-medium text-ink-charcoal transition-colors hover:border-powder-blue hover:bg-pure-white"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-slate-gray" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <a
            href={cvHref}
            download
            className="dock-btn-ghost !py-2 !px-4 !text-[14px]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.cv}</span>
          </a>

          <a
            href="#contact"
            className="dock-btn-primary !py-2 !px-5 !text-[14px]"
          >
            {t.contact}
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleLang(lang === "pt" ? "en" : "pt")}
            className="inline-flex items-center gap-1 rounded-pill border border-hairline bg-surface-ivory px-3 py-1.5 text-[13px] font-medium text-ink-charcoal"
          >
            <Globe className="h-3.5 w-3.5 text-slate-gray" />
            <span>{lang.toUpperCase()}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-pill border border-hairline bg-pure-white text-ink-charcoal"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-hairline bg-pure-white px-6 py-4 space-y-3">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-pill px-3 py-2 text-[15px] font-medium text-ink-charcoal hover:bg-surface-ivory"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-hairline">
            <a
              href={cvHref}
              download
              className="dock-btn-ghost flex-1 !py-2.5 !text-[14px]"
            >
              <Download className="h-4 w-4" />
              <span>{t.cv}</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="dock-btn-primary flex-1 !py-2.5 !text-[14px]"
            >
              {t.contact}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
