"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/demos/", label: "Demos" },
  { href: "/tools/", label: "Tools" },
  { href: "/#about", label: "About" },
  { href: "/skills/", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "light" || current === "dark") {
      setTheme(current);
    }
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore storage errors
    }
  }

  function active(href: string) {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname === href.replace(/\/$/, "");
  }

  return (
    <header className="site-nav">
      <div className="nav-pill">
        <Link className="brand" href="/#top" aria-label="Tushar Sharma — home" onClick={() => setOpen(false)}>
          <img className="brand-logo" src="/assets/images/logo-mark.png" alt="1MxTushar logo" />
          <span>
            Tushar Sharma<small>Full-Stack Developer</small>
          </span>
        </Link>
        <div className="nav-controls">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>
          <button
            className="nav-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
        <nav aria-label="Primary">
          <ul className={`nav-links${open ? " open" : ""}`} id="navLinks">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  className={`nav-item${active(link.href) ? " active" : ""}`}
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a className="btn btn-solid btn-sm" href={whatsappLink("Hi Tushar!")} target="_blank" rel="noopener noreferrer">
                WhatsApp Me
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
