import Link from "next/link";
import { Clock } from "./Clock";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <div className="site-header__row">
          <Link href="/" className="brand" aria-label="Kuheli Begum, home">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 40 40">
                <path
                  d="M21 3.5C10.5 3 3.6 10.4 3.8 20.2 4 30 11.4 36.6 20.6 36.4 30 36.2 36.6 29 36.3 19.6 36 10.6 29.8 4.6 22 4.2"
                  fill="none"
                  stroke="var(--pen)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              kb
            </span>
            Kuheli Begum
          </Link>
          <nav className="nav" aria-label="Sections">
            <a className="ink-link" href="/#work">Work</a>
            <a className="ink-link" href="/#about">About</a>
            <a className="ink-link" href="/#contact">Contact</a>
          </nav>
          <p className="header-time">
            <strong>Bengaluru</strong>
            <span><Clock /> IST · </span>open to SDE roles
          </p>
        </div>
      </div>
    </header>
  );
}
