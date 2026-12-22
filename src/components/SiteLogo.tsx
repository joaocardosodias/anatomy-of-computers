interface SiteLogoProps {
  compact?: boolean;
  onClick?: () => void;
}

export function SiteLogo({ compact = false, onClick }: SiteLogoProps) {
  return (
    <a
      href="#/"
      className={compact ? "site-logo site-logo--compact" : "site-logo"}
      onClick={onClick}
      aria-label="Anatomy of Computers — Ir para a capa"
    >
      <span className="site-logo-wordmark">
        Anatomy of <span className="accent-word">Computers</span>
      </span>
    </a>
  );
}

export function SidebarArrowIcon({ dir }: { dir: "open" | "close" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      {dir === "open" ? (
        <>
          <line x1="2.5" y1="3" x2="2.5" y2="13" stroke="currentColor" strokeWidth="1.3" />
          <line x1="5.5" y1="8" x2="13" y2="8" stroke="currentColor" strokeWidth="1.3" />
          <polyline points="9.5,4.5 13,8 9.5,11.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
        </>
      ) : (
        <>
          <line x1="13.5" y1="3" x2="13.5" y2="13" stroke="currentColor" strokeWidth="1.3" />
          <line x1="10.5" y1="8" x2="3" y2="8" stroke="currentColor" strokeWidth="1.3" />
          <polyline points="6.5,4.5 3,8 6.5,11.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
        </>
      )}
    </svg>
  );
}
