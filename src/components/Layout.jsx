import { useEffect, useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";
import { Icon, socialIcon } from "./Icons";
import Ext from "./Ext";
import useReveal from "./useReveal";
import { person, socials } from "../data/profile";

const nav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Open source", href: "/open-source" },
  { label: "Résumé", href: "/resume" },
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  const apply = () => {
    root.dataset.theme = next;
    root.style.colorScheme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch { /* storage is off */ }
  };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !still) document.startViewTransition(apply);
  else apply();
}

function Header({ path }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const current = (href) => (href !== "/resume" && !href.includes("#") && path.startsWith(href) ? "page" : undefined);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a href="/" className="wordmark" aria-label="im. Isaac Makinde, home">im<span>.</span></a>
        <nav className="desktop-links" aria-label="Main">
          {nav.map((item) => <a key={item.href} href={item.href} aria-current={current(item.href)}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="round-button" type="button" onClick={toggleTheme} aria-label="Switch between light and dark">
            <Icon.Moon className="when-light" aria-hidden="true" /><Icon.Sun className="when-dark" aria-hidden="true" />
          </button>
          <a href="/#contact" className="nav-contact">Let&apos;s talk <Icon.Out aria-hidden="true" /></a>
          <button className="round-button menu-button" type="button" onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav">
            {open ? <Icon.Close /> : <Icon.Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <m.nav id="mobile-nav" className="mobile-links" aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}>
            {[...nav, { label: "Contact", href: "/#contact" }].map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<Icon.Out aria-hidden="true" /></a>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer shell">
      <a href="/" className="wordmark" aria-label="im. Isaac Makinde, home">im<span>.</span></a>
      <nav aria-label="Social profiles">
        {socials.map(({ name, url }) => {
          const Mark = socialIcon[name];
          return <Ext key={name} href={url}><Mark aria-hidden="true" />{name}</Ext>;
        })}
      </nav>
      <small>© 2026 {person.name}. All rights reserved.</small>
    </footer>
  );
}

export default function Layout({ path, children }) {
  useReveal();
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip-link" href="#main">Skip to content</a>
        <Header path={path} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
