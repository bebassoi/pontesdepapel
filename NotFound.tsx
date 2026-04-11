/* =============================================================
   404 NOT FOUND PAGE — Pontes de Papel
   Design: Warm Storytelling + Paper Craft Aesthetic
   ============================================================= */

import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Home } from "lucide-react";
import PageLayout from "@/components/PageLayout";

export default function NotFound() {
  return (
    <PageLayout>
      <section
        className="min-h-screen flex items-center justify-center pt-20 pb-20"
        style={{
          background: "linear-gradient(135deg, oklch(0.96 0.04 25) 0%, oklch(0.98 0.02 75) 60%, oklch(0.95 0.04 240) 100%)",
        }}
      >
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Floating envelope */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-3xl shadow-xl mb-8"
              style={{ backgroundColor: "var(--color-brand-yellow)" }}
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="5" width="20" height="14" rx="2" stroke="white" strokeWidth="1.5"/>
                <path d="M2 7L12 13L22 7" stroke="white" strokeWidth="1.5"/>
              </svg>
            </motion.div>

            <h1
              className="text-8xl md:text-9xl font-black mb-4"
              style={{ fontFamily: "'Fraunces', serif", color: "var(--color-brand-red)" }}
            >
              404
            </h1>

            <h2
              className="text-3xl md:text-4xl font-black mb-4"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Carta não encontrada
            </h2>

            <p
              className="text-xl mb-2"
              style={{ fontFamily: "'Caveat', cursive", color: "var(--color-brand-terracotta)" }}
            >
              "Parece que esta carta se perdeu no oceano..."
            </p>

            <p className="text-muted-foreground mb-10 max-w-md mx-auto">
              A página que você procura não existe ou foi movida.
              Mas não se preocupe — há muito mais para descobrir no Pontes de Papel.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white shadow-lg hover:scale-105 transition-all"
                style={{ backgroundColor: "var(--color-brand-red)" }}
              >
                <Home className="w-4 h-4" />
                Voltar ao início
              </Link>
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold border-2 hover:bg-brand-cream transition-all"
                style={{ borderColor: "var(--color-brand-blue)", color: "var(--color-brand-blue)" }}
              >
                Fale conosco <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
