import { CHAPTERS } from "../content/chapters";
import type { ChapterMeta } from "../content/chapters";

interface ChapterSidebarProps {
  currentPath: string;
  open: boolean;
  onClose: () => void;
}

function groupByPart(chapters: ChapterMeta[]): [string, ChapterMeta[]][] {
  const map = new Map<string, ChapterMeta[]>();
  for (const ch of chapters) {
    const list = map.get(ch.part) ?? [];
    list.push(ch);
    map.set(ch.part, list);
  }
  return Array.from(map.entries());
}

export function ChapterSidebar({
  currentPath,
  open,
  onClose,
}: ChapterSidebarProps) {
  const isHome = currentPath === "/" || currentPath === "";
  const groups = groupByPart(CHAPTERS);

  const handleLinkClick = () => {
    if (window.innerWidth < 1080) {
      onClose();
    }
  };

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
          <span className="sidebar-eyebrow">ÍNDICE</span>
          <a href="#/" className="sidebar-title" onClick={handleLinkClick}>
            Anatomy of <span className="accent-word">Computers</span>
          </a>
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

          {groups.map(([part, items]) => (
            <div key={part} className="sidebar-group">
              <div className="sidebar-part-label">{part}</div>
              {items.map((ch) => {
                const targetPath = `/cap/${ch.slug}`;
                const isActive = currentPath === targetPath;
                const isPublished = ch.status === "published";

                if (!isPublished) {
                  return (
                    <div
                      key={ch.slug}
                      className="sidebar-item sidebar-item--planned"
                      aria-disabled="true"
                    >
                      <span className="sidebar-item-num">{ch.number}</span>
                      <span className="sidebar-item-text">
                        {ch.title}
                        <span className="sidebar-item-badge">em breve</span>
                      </span>
                    </div>
                  );
                }

                return (
                  <a
                    key={ch.slug}
                    href={`#${targetPath}`}
                    className={
                      isActive
                        ? "sidebar-item sidebar-item--active"
                        : "sidebar-item"
                    }
                    onClick={handleLinkClick}
                  >
                    <span className="sidebar-item-num">{ch.number}</span>
                    <span className="sidebar-item-text">{ch.title}</span>
                  </a>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span>
            {CHAPTERS.filter((c) => c.status === "published").length} /{" "}
            {CHAPTERS.length} capítulos
          </span>
        </div>
      </aside>
    </>
  );
}
