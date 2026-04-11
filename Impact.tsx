/* =============================================================
   IMPACT PAGE — Pontes de Papel
   Design: Warm Storytelling + Paper Craft Aesthetic
   Sections: Expected impact, pillars, testimonials placeholder, future vision
   ============================================================= */

import { motion, type Transition } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Heart, Globe, BookOpen, Lightbulb, TrendingUp, Users, Star } from "lucide-react";
import PageLayout from "@/components/PageLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] } as Transition,
  }),
};

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/hero-main-cR9XH74EyNr5RBoiovB5FC.webp";

const impactAreas = [
  {
    icon: Heart,
    title: "Desenvolvimento da Empatia",
    description: "Ao ler sobre a vida de uma criança de outro país, os estudantes desenvolvem a capacidade de se colocar no lugar do outro — uma habilidade fundamental para a vida em sociedade.",
    outcomes: [
      "Maior sensibilidade às diferenças culturais",
      "Redução de comportamentos preconceituosos",
      "Melhora nas relações interpessoais em sala",
    ],
    color: "var(--color-brand-red)",
    bg: "var(--color-brand-red-light)",
  },
  {
    icon: Globe,
    title: "Consciência Global",
    description: "O projeto amplia o horizonte das crianças, mostrando que o mundo é maior e mais diverso do que o seu bairro ou cidade — e que essa diversidade é uma riqueza, não uma ameaça.",
    outcomes: [
      "Interesse crescente por geografia e culturas",
      "Questionamento de estereótipos e preconceitos",
      "Formação de visão de mundo mais ampla",
    ],
    color: "var(--color-brand-blue)",
    bg: "var(--color-brand-blue-light)",
  },
  {
    icon: BookOpen,
    title: "Enriquecimento Curricular",
    description: "O Pontes de Papel se integra naturalmente ao currículo escolar, enriquecendo disciplinas como Língua Portuguesa, História, Geografia e Educação para a Cidadania.",
    outcomes: [
      "Melhora nas habilidades de escrita e leitura",
      "Aprendizado contextualizado sobre Angola e Brasil",
      "Desenvolvimento do pensamento crítico",
    ],
    color: "var(--color-brand-terracotta)",
    bg: "oklch(0.95 0.04 35)",
  },
  {
    icon: Lightbulb,
    title: "Redução do Preconceito",
    description: "O contato direto e humanizado com crianças de outro país é uma das formas mais eficazes de combater estereótipos — porque transforma o 'outro' em uma pessoa real, com nome e história.",
    outcomes: [
      "Desconstrução de estereótipos sobre África",
      "Valorização da diversidade cultural",
      "Ambiente escolar mais inclusivo",
    ],
    color: "var(--color-brand-yellow)",
    bg: "var(--color-brand-yellow-light)",
  },
];

const metrics = [
  { value: "2", label: "países conectados", icon: Globe, color: "var(--color-brand-blue)" },
  { value: "100%", label: "gratuito para escolas", icon: Heart, color: "var(--color-brand-red)" },
  { value: "6", label: "etapas pedagógicas", icon: BookOpen, color: "var(--color-brand-terracotta)" },
  { value: "∞", label: "histórias para contar", icon: Star, color: "var(--color-brand-yellow)" },
];

const testimonialPlaceholders = [
  {
    quote: "Este espaço será preenchido com o depoimento de um educador participante.",
    name: "Professora",
    role: "Escola parceira, Brasil",
    color: "var(--color-brand-red)",
  },
  {
    quote: "Este espaço será preenchido com o depoimento de um estudante participante.",
    name: "Estudante",
    role: "Escola parceira, Angola",
    color: "var(--color-brand-blue)",
  },
  {
    quote: "Este espaço será preenchido com o depoimento de um coordenador escolar.",
    name: "Coordenador",
    role: "Escola parceira, Brasil",
    color: "var(--color-brand-terracotta)",
  },
];

export default function Impact() {
  return (
    <PageLayout>
      {/* ── PAGE HERO ── */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, oklch(0.96 0.04 35) 0%, oklch(0.98 0.02 75) 60%, oklch(0.95 0.03 25) 100%)",
        }}
      >
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: "var(--color-brand-terracotta)" }}>
                Impacto
              </p>
              <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
                O impacto que acreditamos ser possível
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Ainda estamos construindo nossa história de impacto — mas acreditamos profundamente 
                no poder transformador de cada carta trocada.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img src={HERO_IMG} alt="Conexão entre crianças" className="w-full h-auto" />
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 md:h-14" style={{ display: "block" }}>
            <path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,35 1440,30 L1440,60 L0,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── METRICS ── */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {metrics.map((metric, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="text-center p-6 rounded-2xl border border-border"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: `${metric.color}20` }}
                >
                  <metric.icon className="w-6 h-6" style={{ color: metric.color }} />
                </div>
                <p className="text-4xl font-black mb-1" style={{ fontFamily: "'Fraunces', serif", color: metric.color }}>
                  {metric.value}
                </p>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT AREAS ── */}
      <section style={{ backgroundColor: "var(--color-brand-cream)" }} className="py-20 md:py-28">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--color-brand-terracotta)" }}>
              Áreas de impacto
            </p>
            <h2 className="section-heading centered text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              O que o projeto transforma?
            </h2>
            <p className="mt-8 text-muted-foreground max-w-2xl mx-auto text-lg">
              O Pontes de Papel foi desenhado para gerar impacto em múltiplas dimensões 
              do desenvolvimento humano e educacional.
            </p>
          </motion.div>

          <div className="space-y-8">
            {impactAreas.map((area, i) => (
              <motion.div
                key={area.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i % 2}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="rounded-3xl p-8" style={{ backgroundColor: area.bg }}>
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: area.color }}
                      >
                        <area.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
                        {area.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-5">{area.description}</p>
                    <div className="space-y-2">
                      {area.outcomes.map((outcome, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm font-medium">
                          <TrendingUp className="w-4 h-4 flex-shrink-0" style={{ color: area.color }} />
                          {outcome}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={`hidden lg:flex items-center justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div
                    className="w-48 h-48 rounded-full flex items-center justify-center opacity-20"
                    style={{ backgroundColor: area.color }}
                  >
                    <area.icon className="w-24 h-24 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS PLACEHOLDER ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6"
              style={{ backgroundColor: "var(--color-brand-yellow-light)", color: "var(--color-brand-terracotta)" }}
            >
              <Star className="w-4 h-4" />
              Em breve
            </div>
            <h2 className="section-heading centered text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              Vozes do projeto
            </h2>
            <p className="mt-8 text-muted-foreground max-w-2xl mx-auto text-lg">
              À medida que o projeto avança, este espaço será preenchido com depoimentos reais 
              de estudantes, professores e coordenadores que viveram a experiência.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialPlaceholders.map((t, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="rounded-2xl p-6 border-2 border-dashed"
                style={{ borderColor: `${t.color}40` }}
              >
                <div className="text-4xl mb-4 opacity-30">"</div>
                <p className="text-muted-foreground italic leading-relaxed mb-6 text-sm">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${t.color}20` }}
                  >
                    <Users className="w-5 h-5" style={{ color: t.color }} />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FUTURE VISION ── */}
      <section
        className="py-20 md:py-28 relative overflow-hidden"
        style={{ backgroundColor: "var(--color-brand-blue)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <circle cx="100" cy="100" r="150" fill="white" />
            <circle cx="300" cy="300" r="100" fill="white" />
          </svg>
        </div>
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="text-sm font-bold uppercase tracking-widest mb-4 text-white/60">
                Visão de futuro
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
                Para onde queremos chegar
              </h2>
              <p className="text-white/80 text-lg leading-relaxed mb-10">
                O Pontes de Papel tem a ambição de se tornar uma rede global de intercâmbio cultural 
                entre escolas de países de língua portuguesa — e, no futuro, além delas.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                {[
                  { icon: "🏫", title: "100+ escolas", text: "conectadas no primeiro ano de operação" },
                  { icon: "✉️", title: "10.000+ cartas", text: "trocadas entre estudantes dos dois países" },
                  { icon: "🌍", title: "5 países", text: "conectados na expansão para outros países lusófonos" },
                ].map((goal, i) => (
                  <div key={i} className="rounded-2xl p-5 bg-white/10 border border-white/20">
                    <div className="text-3xl mb-3">{goal.icon}</div>
                    <p className="font-black text-white text-xl mb-1" style={{ fontFamily: "'Fraunces', serif" }}>
                      {goal.title}
                    </p>
                    <p className="text-white/60 text-sm">{goal.text}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/participe"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold bg-white hover:scale-105 transition-all shadow-xl"
                style={{ color: "var(--color-brand-blue)" }}
              >
                Ajude a construir esse futuro <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
