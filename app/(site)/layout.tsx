import { IconSprite } from "@/components/site/icons";
import "./site.css";

/** Public Codevolve site shell: light theme scoped to `.cv-site` (see ./site.css). */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="cv-site">
      <IconSprite />
      <a className="skip" href="#main">
        Skip to content
      </a>
      {children}
    </div>
  );
}
