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

export function ThemeToggleIcon({ theme }: { theme: "light" | "dark" }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      {theme === "dark" ? (
        <>
          <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.3" />
          <line x1="8" y1="1.5" x2="8" y2="3.2" stroke="currentColor" strokeWidth="1.3" />
          <line x1="8" y1="12.8" x2="8" y2="14.5" stroke="currentColor" strokeWidth="1.3" />
          <line x1="1.5" y1="8" x2="3.2" y2="8" stroke="currentColor" strokeWidth="1.3" />
          <line x1="12.8" y1="8" x2="14.5" y2="8" stroke="currentColor" strokeWidth="1.3" />
          <line x1="3.4" y1="3.4" x2="4.6" y2="4.6" stroke="currentColor" strokeWidth="1.3" />
          <line x1="11.4" y1="11.4" x2="12.6" y2="12.6" stroke="currentColor" strokeWidth="1.3" />
          <line x1="12.6" y1="3.4" x2="11.4" y2="4.6" stroke="currentColor" strokeWidth="1.3" />
          <line x1="4.6" y1="11.4" x2="3.4" y2="12.6" stroke="currentColor" strokeWidth="1.3" />
        </>
      ) : (
        <path
          d="M12.8 10.2A5.3 5.3 0 0 1 5.8 3.2a5.5 5.5 0 1 0 7 7z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
