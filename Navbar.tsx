/* =============================================================
   NAVBAR — Pontes de Papel
   Design: Warm Storytelling + Paper Craft
   Sticky top nav with mobile hamburger menu
   ============================================================= */

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/como-funciona", label: "Como Funciona" },
  { href: "/impacto", label: "Impacto" },
  { href: "/participe", label: "Participe" },
  { href: "/equipe", label: "Equipe" },
  { href: "/contato", label: "Contato" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-brand-red flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M3 8L12 3L21 8V19L12 22L3 19V8Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M3 8L12 13L21 8" stroke="white" strokeWidth="1.5"/>
                <path d="M12 13V22" stroke="white" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-bold text-base tracking-tight"
                style={{ fontFamily: "'Fraunces', serif", color: "var(--color-brand-red)" }}
              >
                Pontes de Papel
              </span>
              <span className="text-xs text-muted-foreground hidden sm:block">Brasil & Angola</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link text-sm font-semibold transition-colors ${
                  location === link.href
                    ? "text-brand-red active"
                    : "text-foreground hover:text-brand-red"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA button desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/participe"
              className="px-5 py-2 rounded-full text-sm font-bold text-white shadow-md hover:shadow-lg hover:scale-105 transition-all"
              style={{ backgroundColor: "var(--color-brand-red)" }}
            >
              Leve a sua escola
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-brand-cream-dark transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? (
              <X className="w-6 h-6 text-brand-red" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-border shadow-lg">
          <nav className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                  location === link.href
                    ? "bg-brand-cream text-brand-red"
                    : "hover:bg-brand-cream text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/participe"
              className="mt-3 px-5 py-3 rounded-full text-sm font-bold text-white text-center shadow-md"
              style={{ backgroundColor: "var(--color-brand-red)" }}
            >
              Leve ao sua escola
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
