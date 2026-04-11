/* =============================================================
   FOOTER — Pontes de Papel
   Design: Warm Storytelling + Paper Craft
   Dark footer with warm brand colors
   ============================================================= */

import { Link } from "wouter";
import { Mail, Instagram, Linkedin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--color-brand-dark)" }} className="text-white">
      {/* Wave divider top */}
      <div className="overflow-hidden leading-none" style={{ marginTop: "-2px" }}>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 md:h-16" style={{ display: "block" }}>
          <path
            d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z"
            fill="var(--color-brand-dark)"
          />
        </svg>
      </div>

      <div className="container pb-12 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--color-brand-red)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M3 8L12 3L21 8V19L12 22L3 19V8Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M3 8L12 13L21 8" stroke="white" strokeWidth="1.5"/>
                  <path d="M12 13V22" stroke="white" strokeWidth="1.5"/>
                </svg>
              </div>
              <span className="font-bold text-lg" style={{ fontFamily: "'Fraunces', serif" }}>
                Pontes de Papel
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Conectando estudantes do Brasil e de Angola através da troca de cartas, 
              promovendo empatia, compreensão cultural e cidadania global desde a infância.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:pontesdepapelorg@gmail.com"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="E-mail"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/50 mb-4">Navegação</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Início" },
                { href: "/sobre", label: "Sobre o Projeto" },
                { href: "/como-funciona", label: "Como Funciona" },
                { href: "/impacto", label: "Impacto" },
                { href: "/participe", label: "Participe" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/50 mb-4">Contato</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:pontesdepapelorg@gmail.com" className="text-white/70 hover:text-white text-sm transition-colors flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  pontesdepapelorg@gmail.com
                </a>
              </li>
              <li className="text-white/70 text-sm">Brasil & Angola</li>
            </ul>
            <div className="mt-6">
              <Link
                href="/participe"
                className="inline-block px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-md hover:opacity-90 transition-opacity"
                style={{ backgroundColor: "var(--color-brand-red)" }}
              >
                Leve ao sua escola →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Pontes de Papel. Todos os direitos reservados.
          </p>
          <p className="text-white/40 text-xs flex items-center gap-1">
            Feito com <Heart className="w-3 h-3 text-brand-red fill-current" style={{ color: "var(--color-brand-red)" }} /> para um mundo mais empático
          </p>
        </div>
      </div>
    </footer>
  );
}
