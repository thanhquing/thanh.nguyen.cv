"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Moon, Store, Sun } from "lucide-react";
import { tenantList, type TenantId } from "@/content/profile";
import s from "./site.module.css";

// The theme lives on <html data-theme> (set before paint in layout.tsx); CSS picks the icon.
export function ThemeToggle() {
  const flip = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button type="button" className={s.iconButton} onClick={flip} aria-label="Switch between light and dark theme">
      <Sun size={18} className={s.sun} />
      <Moon size={18} className={s.moon} />
    </button>
  );
}

export function RoleSwitch({ tenant, onChange }: { tenant: TenantId; onChange: (t: TenantId) => void }) {
  return (
    <div className={s.roles} role="radiogroup" aria-label="Show this portfolio for the role">
      {tenantList.map((t) => (
        <a
          key={t.id}
          href={t.path}
          role="radio"
          aria-checked={t.id === tenant}
          className={s.role}
          data-on={t.id === tenant}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            onChange(t.id);
          }}
        >
          {t.id === tenant && (
            <motion.span layoutId="role-pill" className={s.rolePill} transition={{ type: "spring", stiffness: 500, damping: 38 }} />
          )}
          <span className={s.roleLabel}>
            {t.id === "lead" ? (
              <>
                <span className={s.roleLong}>Frontend </span>Lead
              </>
            ) : t.id === "frontend" ? (
              <>
                <span className={s.roleLong}>Frontend</span>
                <span className={s.roleShort}>FE</span>
              </>
            ) : (
              "Fullstack"
            )}
          </span>
        </a>
      ))}
    </div>
  );
}

export function SiteNav({ children, store = false }: { children?: React.ReactNode; store?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={s.nav} data-scrolled={scrolled}>
      <div className={`container ${s.navInner}`}>
        <Link href="/" className={s.brand} aria-label="thanh.nguyen.cv, home">
          <img src="/brand/mark.svg" alt="" width={32} height={32} className={s.brandMark} />
          <span>
            thanh.nguyen<span className={s.brandDim}>.cv</span>
            {store && <span className={s.brandApps}>Apps</span>}
          </span>
        </Link>

        {!store && (
          <nav className={s.links} aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        )}

        <div className={s.actions}>
          {children}
          {store ? (
            <Link href="/" className={s.pillLink}>
              Portfolio
            </Link>
          ) : (
            <Link href="/apps" className={s.pillLink}>
              <Store size={16} /> <span className={s.pillText}>Apps</span>
            </Link>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={`container ${s.footerInner}`}>
        <span>© {new Date().getFullYear()} Nguyễn Tuấn Thanh</span>
        <span className={s.footerDim}>Built with Next.js, React and Motion. Static, served from Cloudflare.</span>
      </div>
    </footer>
  );
}
