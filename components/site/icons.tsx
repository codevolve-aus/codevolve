/** Shared SVG sprite and small brand pieces for the public Codevolve site. */

export type IconName = "wa" | "bot" | "flow" | "arrow" | "mail" | "phone" | "menu";

/** Inline sprite rendered once per page; icons reference it with `<use href="#i-…">`. */
export function IconSprite() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      aria-hidden="true"
    >
      <defs>
        <symbol id="i-wa" viewBox="0 0 24 24">
          <path d="M20.8 11.8a8.8 8.8 0 0 1-13 7.7L3 21l1.5-4.7a8.8 8.8 0 1 1 16.3-4.5Z" />
          <path d="M9 7.8c-.5-.7-1.6-.4-1.7.7-.3 3.5 3.9 7.5 7.3 7.5 1.1 0 1.7-.9 1.3-1.5l-2-1.2-.9 1c-1.7-.7-2.8-1.8-3.5-3.5l.7-.9Z" />
        </symbol>
        <symbol id="i-bot" viewBox="0 0 24 24">
          <rect x="4" y="7" width="16" height="13" rx="4" />
          <path d="M12 7V3m-2 0h4M1 12v4m22-4v4M9 12h.01M15 12h.01M9 16h6" />
        </symbol>
        <symbol id="i-flow" viewBox="0 0 24 24">
          <rect x="2" y="9" width="6" height="6" rx="1" />
          <rect x="16" y="2" width="6" height="6" rx="1" />
          <rect x="16" y="16" width="6" height="6" rx="1" />
          <path d="M8 12h4V5h4m-4 7v7h4" />
        </symbol>
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M4 12h16m-6-6 6 6-6 6" />
        </symbol>
        <symbol id="i-mail" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </symbol>
        <symbol id="i-phone" viewBox="0 0 24 24">
          <path d="M5 3h4l2 5-3 2c1.5 3.3 3.6 5.4 7 7l2-3 5 2v4c0 1-1 2-2 2C10 22 2 14 2 5c0-1 1-2 3-2Z" />
        </symbol>
        <symbol id="i-menu" viewBox="0 0 24 24">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </symbol>
      </defs>
    </svg>
  );
}

/** A stroked icon from the sprite. */
export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

/** The `</>` wordmark used in the nav and footer. */
export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Codevolve home">
      <svg viewBox="0 0 46 34" aria-hidden="true">
        <path className="mark" d="M16 5 3 17l13 12M30 5l13 12-13 12M27 7l-8 20" />
      </svg>
      codevolve<span className="dot">.</span>
    </a>
  );
}
