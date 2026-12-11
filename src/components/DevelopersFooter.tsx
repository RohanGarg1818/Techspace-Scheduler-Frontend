import React from "react";
import { ThemeMode } from "../types/calendar";

type FooterSurface = "panel" | "embedded" | "canvas";

interface DevelopersFooterProps {
  theme?: ThemeMode;
  surface?: FooterSurface;
}

const DEVELOPER_NAMES = [
  "Rohan Garg",
  "Roshan Yadav",
  "Shaurya Narain Singh",
  "Prakhar Jain",
  "Dherya Kapoor",
  "Priyanshu Yadav",
  "Saanvi Singhal",
  "Rohit",
  "Suraj",
] as const;

export const DevelopersFooter: React.FC<DevelopersFooterProps> = ({
  theme = "light",
  surface = "panel",
}) => {
  const isDark = theme === "dark";

  return (
    <footer
      className={`ts-dev-footer ts-dev-footer--${surface} ${isDark ? "ts-dev-footer--dark" : "ts-dev-footer--light"}`}
      aria-label="TechSpace Developers"
    >
      <div className="ts-dev-footer__watermark" aria-hidden="true">
        TECHSPACE
      </div>

      <div className="ts-dev-footer__content">
        <div className="ts-dev-footer__header">
          <span className="ts-dev-footer__line ts-dev-footer__line--left" />
          <span className="ts-dev-footer__title">DEVELOPERS</span>
          <span className="ts-dev-footer__line ts-dev-footer__line--right" />
        </div>

        <ul className="ts-dev-footer__grid">
          {DEVELOPER_NAMES.map((name) => (
            <li key={name} className="ts-dev-footer__name">
              {name}
            </li>
          ))}
        </ul>

        <ul className="uiverse-social-icons">
          <li className="icon-content">
            <a
              href="https://www.linkedin.com/company/techspace-usict"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              data-social="linkedin"
            >
              <div className="filled" aria-hidden="true" />
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
              </svg>
            </a>
            <div className="tooltip" aria-hidden="true">
              LinkedIn
            </div>
          </li>

          <li className="icon-content">
            <a
              href="https://www.instagram.com/techspace_usict?fqnt=MWpnbmdjd25rcjRocA=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              data-social="instagram"
            >
              <div className="filled" aria-hidden="true" />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <div className="tooltip" aria-hidden="true">
              Instagram
            </div>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default DevelopersFooter;
