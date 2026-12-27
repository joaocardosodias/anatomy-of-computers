import React, { useEffect, useRef, useState } from "react";
import { ChapterSidebar } from "./ChapterSidebar";
import { SidebarArrowIcon, SiteLogo, ThemeToggleIcon } from "./SiteLogo";

type ThemeMode = "light" | "dark";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  const preset = document.documentElement.dataset.theme;
  if (preset === "dark" || preset === "light") return preset;
  const saved = window.localStorage.getItem("aoc-theme");
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

interface BroadsheetLayoutProps {
  sectionLabel?: string;
  currentPath: string;
  children: React.ReactNode;
}

export function BroadsheetLayout({
  sectionLabel,
  currentPath,
  children,
}: BroadsheetLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1080 : true
  );
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 1080 : false
  );
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [progress, setProgress] = useState<number>(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  const drawerOpen = sidebarOpen && isMobile;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try {
        saved = window.localStorage.getItem("aoc-theme");
      } catch {
        saved = null;
      }
      if (saved !== "dark" && saved !== "light") {
        setTheme(e.matches ? "dark" : "light");
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1080px)");
    const onChange = (e: MediaQueryListEvent) => {
      setSidebarOpen(e.matches);
      setIsMobile(!e.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const content = contentRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    content?.setAttribute("inert", "");
    content?.setAttribute("aria-hidden", "true");
    return () => {
      document.body.style.overflow = prevOverflow;
      content?.removeAttribute("inert");
      content?.removeAttribute("aria-hidden");
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && window.innerWidth < 1080 && sidebarOpen) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sidebarOpen]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setProgress(pct);
    };

    updateProgress();
    const ro = new ResizeObserver(updateProgress);
    ro.observe(document.documentElement);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [currentPath]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem("aoc-theme", next);
      } catch {
        // localStorage indisponível (modo privado, por exemplo)
      }
      return next;
    });
  };

  return (
    <div
      className={
        sidebarOpen ? "app-shell" : "app-shell app-shell--sidebar-collapsed"
      }
    >
      <button
        type="button"
        className="skip-link"
        onClick={() => {
          mainRef.current?.focus();
          mainRef.current?.scrollIntoView({ block: "start" });
        }}
      >
        Pular para o conteúdo
      </button>

      <ChapterSidebar
        currentPath={currentPath}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="app-content" ref={contentRef}>
        <header className="top-bar">
          <div className="top-bar-inner">
            <div className="top-bar-left">
              <div
                className={
                  sidebarOpen
                    ? "top-bar-collapsed-controls top-bar-collapsed-only"
                    : "top-bar-collapsed-controls"
                }
              >
                <button
                  type="button"
                  className="sidebar-arrow-btn"
                  onClick={() => setSidebarOpen(true)}
                  aria-expanded={sidebarOpen}
                  title="Abrir barra lateral"
                  aria-label="Abrir barra lateral"
                >
                  <SidebarArrowIcon dir="open" />
                </button>
                <SiteLogo compact />
              </div>

              {sectionLabel && (
                <span className="top-bar-section">{sectionLabel}</span>
              )}
            </div>

            <div className="top-bar-right">
              <button
                type="button"
                className="sidebar-arrow-btn"
                onClick={toggleTheme}
                title={theme === "dark" ? "Modo claro" : "Modo escuro"}
                aria-label={
                  theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"
                }
              >
                <ThemeToggleIcon theme={theme} />
              </button>
            </div>
          </div>

          <div
            className="top-bar-progress"
            style={{ transform: `scaleX(${progress / 100})` }}
            aria-hidden="true"
          />
        </header>

        <div className="sheet">
          <main id="conteudo" ref={mainRef} tabIndex={-1}>
            {children}
          </main>

          <footer className="sheet-footer">
            <span>Anatomy of Computers</span>
            <span className="sheet-footer-handle">notas de estudo</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
