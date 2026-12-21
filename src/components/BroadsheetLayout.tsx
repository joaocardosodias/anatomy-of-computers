import React, { useEffect, useState } from "react";
import { ChapterSidebar } from "./ChapterSidebar";

interface BroadsheetLayoutProps {
  runningTitle?: string;
  currentPath: string;
  children: React.ReactNode;
}

export function BroadsheetLayout({
  runningTitle = "ANATOMY OF COMPUTERS",
  currentPath,
  children,
}: BroadsheetLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1080 : true
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && window.innerWidth < 1080 && sidebarOpen) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sidebarOpen]);

  return (
    <div
      className={
        sidebarOpen ? "app-shell" : "app-shell app-shell--sidebar-collapsed"
      }
    >
      <ChapterSidebar
        currentPath={currentPath}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="app-content">
        <div className="sheet">
          <header className="running-header">
            <nav className="running-header-nav" aria-label="Navegação principal">
              <button
                type="button"
                className="sidebar-toggle-btn"
                onClick={() => setSidebarOpen((open) => !open)}
                aria-expanded={sidebarOpen}
                aria-label={
                  sidebarOpen ? "Ocultar índice de capítulos" : "Abrir índice de capítulos"
                }
              >
                {sidebarOpen ? "← Ocultar índice" : "☰ Capítulos"}
              </button>
              <a href="#/" className="running-header-brand">
                {runningTitle}
              </a>
            </nav>
          </header>

          <main>{children}</main>

          <footer className="sheet-footer">
            <span>Anatomy of Computers</span>
            <span className="sheet-footer-handle">notas de estudo</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
