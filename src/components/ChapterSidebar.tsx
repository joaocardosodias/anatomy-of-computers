import { useEffect, useRef, useState } from "react";
import { ALL_SUBCHAPTERS, BOOK_CHAPTERS } from "../content/chapters";
import type { ChapterGroup } from "../content/chapters";
import { SidebarArrowIcon, SiteLogo } from "./SiteLogo";

interface ChapterSidebarProps {
  currentPath: string;
  open: boolean;
  onClose: () => void;
}

function groupByPart(chapters: ChapterGroup[]): [string, ChapterGroup[]][] {
  const map = new Map<string, ChapterGroup[]>();
  for (const ch of chapters) {
    const list = map.get(ch.part) ?? [];
    list.push(ch);
    map.set(ch.part, list);
  }
  return Array.from(map.entries());
}

function getActiveChapterNumber(currentPath: string): string | null {
  const match = currentPath.match(/^\/cap\/([^/]+)$/);
  if (!match) return null;
  const sub = ALL_SUBCHAPTERS.find((s) => s.slug === match[1]);
  return sub ? sub.chapterNumber : null;
}

export function ChapterSidebar({
  currentPath,
  open,
  onClose,
}: ChapterSidebarProps) {
  const isHome = currentPath === "/" || currentPath === "";
  const groups = groupByPart(BOOK_CHAPTERS);
  const activeChapterNum = getActiveChapterNumber(currentPath);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 1080 : false
  );
  const asideRef = useRef<HTMLElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const wasOpenMobileRef = useRef<boolean>(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1080);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const isOpenMobile = open && isMobile;
    if (isOpenMobile && !wasOpenMobileRef.current) {
      lastFocusedRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const closeBtn = asideRef.current?.querySelector<HTMLElement>(
        'button[aria-label="Ocultar barra lateral"]'
      );
      (closeBtn ?? asideRef.current)?.focus();
    } else if (!isOpenMobile && wasOpenMobileRef.current) {
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
    }
    wasOpenMobileRef.current = isOpenMobile;
  }, [open, isMobile]);

  useEffect(() => {
    if (!open || !isMobile) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !asideRef.current) return;
      const focusables = Array.from(
        asideRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, isMobile]);

  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    initial[activeChapterNum ?? "01"] = true;
    return initial;
  });
  const pendingScrollToActiveRef = useRef<boolean>(true);

  useEffect(() => {
    pendingScrollToActiveRef.current = true;
  }, [currentPath, open]);

  useEffect(() => {
    if (activeChapterNum) {
      // Ao navegar, deixa aberto apenas o capítulo da seção atual para a
      // sidebar não acumular capítulos abertos e esconder o item ativo.
      setExpanded((prev) =>
        prev[activeChapterNum] && Object.keys(prev).length === 1
          ? prev
          : { [activeChapterNum]: true }
      );
    }
  }, [activeChapterNum]);

  useEffect(() => {
    if (!pendingScrollToActiveRef.current) return;
    if (isMobile && !open) return;
    const aside = asideRef.current;
    if (!aside) return;
    const active = aside.querySelector<HTMLElement>(".sidebar-subitem--active");
    if (!active) return;
    pendingScrollToActiveRef.current = false;
    const asideRect = aside.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const visible =
      activeRect.top >= asideRect.top + 56 &&
      activeRect.bottom <= asideRect.bottom - 24;
    if (!visible) {
      aside.scrollTo({
        top:
          aside.scrollTop +
          activeRect.top -
          asideRect.top -
          aside.clientHeight / 2 +
          activeRect.height / 2,
        behavior: "auto",
      });
    }
  }, [currentPath, open, isMobile, expanded]);

  const toggleChapter = (chapterNum: string) => {
    setExpanded((prev) => ({ ...prev, [chapterNum]: !prev[chapterNum] }));
  };

  const handleLinkClick = () => {
    if (window.innerWidth < 1080) {
      onClose();
    }
  };

  const publishedCount = ALL_SUBCHAPTERS.filter(
    (s) => s.status === "published"
  ).length;

  return (
    <>
      {open && (
        <div
          className="sidebar-backdrop"
          aria-hidden="true"
          onClick={onClose}
        />
      )}
      <aside
        ref={asideRef}
        tabIndex={-1}
        className={
          open ? "chapter-sidebar chapter-sidebar--open" : "chapter-sidebar"
        }
        role={open && isMobile ? "dialog" : undefined}
        aria-modal={open && isMobile ? true : undefined}
        aria-label="Índice de capítulos"
      >
        <div className="sidebar-header">
          <div className="sidebar-header-row">
            <SiteLogo compact onClick={handleLinkClick} />
            <button
              type="button"
              className="sidebar-arrow-btn"
              onClick={onClose}
              title="Ocultar barra lateral"
              aria-label="Ocultar barra lateral"
            >
              <SidebarArrowIcon dir="close" />
            </button>
          </div>
          <span className="sidebar-eyebrow">ÍNDICE DE CAPÍTULOS</span>
        </div>

        <nav className="sidebar-nav">
          <a
            href="#/"
            className={
              isHome ? "sidebar-item sidebar-item--active" : "sidebar-item"
            }
            aria-current={isHome ? "page" : undefined}
            onClick={handleLinkClick}
          >
            <span className="sidebar-item-num">00</span>
            <span className="sidebar-item-text">Capa &amp; Visão Geral</span>
          </a>

          {groups.map(([part, chapters]) => (
            <div key={part} className="sidebar-group">
              <div className="sidebar-part-label">{part}</div>
              {chapters.map((ch) => {
                const isExpanded = Boolean(expanded[ch.number]);
                const chPublished = ch.subchapters.filter(
                  (s) => s.status === "published"
                ).length;
                const chHasActive = activeChapterNum === ch.number;

                return (
                  <div key={ch.number} className="sidebar-chapter">
                    <button
                      type="button"
                      className={
                        chHasActive
                          ? "sidebar-chapter-btn sidebar-chapter-btn--has-active"
                          : "sidebar-chapter-btn"
                      }
                      onClick={() => toggleChapter(ch.number)}
                      aria-expanded={isExpanded}
                    >
                      <span className="sidebar-chapter-chevron" aria-hidden="true">
                        {isExpanded ? "▾" : "▸"}
                      </span>
                      <span className="sidebar-item-num">{ch.number}</span>
                      <span className="sidebar-chapter-title">{ch.title}</span>
                      {chPublished > 0 && (
                        <span className="sidebar-chapter-count">
                          {chPublished}/{ch.subchapters.length}
                        </span>
                      )}
                    </button>

                    {isExpanded && (
                      <div className="sidebar-sublist">
                        {ch.subchapters.map((sub) => {
                          const targetPath = `/cap/${sub.slug}`;
                          const isActive = currentPath === targetPath;
                          const isPublished = sub.status === "published";

                          if (!isPublished) {
                            return (
                              <div
                                key={sub.slug}
                                className="sidebar-subitem sidebar-subitem--planned"
                              >
                                <span className="sidebar-subitem-num">
                                  {sub.number}
                                </span>
                                <span className="sidebar-item-text">
                                  {sub.title}
                                </span>
                              </div>
                            );
                          }

                          return (
                            <a
                              key={sub.slug}
                              href={`#${targetPath}`}
                              className={
                                isActive
                                  ? "sidebar-subitem sidebar-subitem--active"
                                  : "sidebar-subitem"
                              }
                              aria-current={isActive ? "page" : undefined}
                              onClick={handleLinkClick}
                            >
                              <span className="sidebar-subitem-num">
                                {sub.number}
                              </span>
                              <span className="sidebar-item-text">
                                {sub.title}
                              </span>
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span>
            {publishedCount} / {ALL_SUBCHAPTERS.length} seções
          </span>
        </div>
      </aside>
    </>
  );
}
