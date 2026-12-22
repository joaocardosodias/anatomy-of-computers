import { useEffect, useState } from "react";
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

  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    initial[activeChapterNum ?? "01"] = true;
    return initial;
  });

  useEffect(() => {
    if (activeChapterNum) {
      setExpanded((prev) =>
        prev[activeChapterNum] ? prev : { ...prev, [activeChapterNum]: true }
      );
    }
  }, [activeChapterNum]);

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
        className={
          open ? "chapter-sidebar chapter-sidebar--open" : "chapter-sidebar"
        }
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
                                aria-disabled="true"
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
