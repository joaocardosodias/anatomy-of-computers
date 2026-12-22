import React, { useEffect, useState } from "react";
import { ChapterSidebar } from "./ChapterSidebar";
import { SidebarArrowIcon, SiteLogo } from "./SiteLogo";

interface BroadsheetLayoutProps {
  runningTitle?: string;
  currentPath: string;
  children: React.ReactNode;
}

export function BroadsheetLayout({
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
          <header
            className={
              sidebarOpen
                ? "running-header running-header--hidden-desktop"
                : "running-header"
            }
          >
            <nav className="running-header-nav" aria-label="Navegação principal">
              <div className="running-header-left">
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
