import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile.js';
import { navItems } from '../data/nav.js';
import { applyMeta } from '../utils/meta';

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    applyMeta(pathname);
    // Move focus to the content after navigation so keyboard and screen-reader users are not left in the menu.
    if (first.current) first.current = false;
    else mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const link = ({ isActive }: { isActive: boolean }) =>
    `block py-2 text-sm font-medium border-b-2 ${
      isActive ? 'border-gold text-navy-900' : 'border-transparent text-charcoal-soft hover:text-navy-900'
    }`;

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-rule bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link to="/" className="font-serif text-lg font-semibold text-navy-900">
            {profile.name}
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
            {navItems.map((n) => (
              <NavLink key={n.to} to={n.to} className={link}>
                {n.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="rounded-sm bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
            >
              Contact
            </Link>
          </nav>

          <button
            className="p-2 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Main" className="border-t border-rule bg-white px-5 pb-4 lg:hidden">
            {[...navItems, { label: 'Contact', to: '/contact' }].map((n) => (
              <NavLink key={n.to} to={n.to} className={link}>
                {n.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>

      <footer className="border-t border-rule bg-white">
        <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-charcoal-soft">
          <p className="font-medium text-navy-900">
            {profile.name}, {profile.location}
          </p>
          <p className="mt-2 max-w-prose">
            This is an independent practice portfolio. Sample projects are not client assignments, campaigns or completed empirical research. All five dashboard datasets are synthetic demonstrations; no verified statistical dataset is currently loaded.
          </p>
        </div>
      </footer>
    </div>
  );
}
