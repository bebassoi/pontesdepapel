/* =============================================================
   HOME PAGE — Pontes de Papel
   Design: Warm Storytelling + Paper Craft Aesthetic
   Sections: Hero, What Is, How It Works, Why It Matters, Who It's For, CTA
   ============================================================= */

import { Link } from "wouter";
import { motion, type Transition } from "framer-motion";
import { ArrowRight, Globe, Heart, BookOpen, Users, Star, Lightbulb, MapPin } from "lucide-react";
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
const MAP_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/map-connection-jLHreJrrcMRcuhUvBpxtVv.webp";
const LETTERS_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/letters-pattern-K8D3iUdT45Wb9KL9RcHcdp.webp";
const CHILDREN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/children-writing-TH4mQ56YB6TJfHbRzuwCeA.webp";

const steps = [
  {
    number: "01",
    title: "Escolas se conectam",
    description: "Voluntários criam a ponte inicial entre uma escola brasileira e outra angolana, sendo responsáveis pela aplicação da jornada.",
    color: "var(--color-brand-red)",
    bg: "var(--color-brand-red-light)",
  },
  {
    number: "02",
    title: "Duplas de Papel",
    description: "Cada aluno é conectado com uma Dupla de Papel, e ao longo de seis semanas eles trocam quatro cartas compartilhando sua vida e realidade.",
    color: "var(--color-brand-yellow)",
    bg: "var(--color-brand-yellow-light)",
  },
  {
    number: "03",
    title: "Cartas cruzam o oceano",
    description: "As cartas são trocadas digitalmente entre turmas do Brasil e de Angola, conectando realidades diferentes. No final, os alunos recebem as originais.",
    color: "var(--color-brand-blue)",
    bg: "var(--color-brand-blue-light)",
  },
  {
    number: "04",
    title: "Reflexão e aprendizado",
    description: "Voluntários conduzem rodas de conversa e atividades culturais sobre as cartas recebidas, ampliando horizontes e promovendo reflexões.",
    color: "var(--color-brand-terracotta)",
    bg: "oklch(0.95 0.04 35)",
  },
];

const pillars = [
  {
    icon: Heart,
    title: "Empatia",
    description: "Crianças aprendem a se colocar no lugar do outro ao conhecer histórias reais de colegas distantes.",
    color: "var(--color-brand-red)",
  },
  {
    icon: Globe,
    title: "Cidadania Global",
    description: "Estudantes desenvolvem consciência sobre o mundo além de suas fronteiras desde cedo.",
    color: "var(--color-brand-blue)",
  },
  {
    icon: BookOpen,
    title: "Educação Cultural",
    description: "O projeto enriquece o currículo escolar com perspectivas africanas e sul-americanas autênticas.",
    color: "var(--color-brand-terracotta)",
  },
  {
    icon: Lightbulb,
    title: "Redução do Preconceito",
    description: "O contato direto com a diversidade combate estereótipos e fortalece o respeito mútuo.",
    color: "var(--color-brand-yellow)",
  },
];

const audiences = [
  {
    icon: BookOpen,
    title: "Escolas",
    description: "Enriqueça o currículo com uma experiência intercultural única. O projeto se adapta a diferentes faixas etárias e disciplinas.",
    cta: "Inscreva sua escola",
    href: "/participe",
    color: "var(--color-brand-red)",
  },
  {
    icon: Users,
    title: "Voluntários",
    description: "Contribua para o projeto sendo voluntário! Auxilie nos processos internos ou crie uma Ponte de Papel aplicando a jornada em uma escola.",
    cta: "Seja voluntário",
    href: "/participe",
    color: "var(--color-brand-blue)",
  },
  {
    icon: Star,
    title: "Parceiros",
    description: "Oferecemos materiais pedagógicos, suporte para escolas e uma comunidade de voluntários comprometidos com a formação de cidadãos globais, empáticos e conscientes.",
    cta: "Seja parceiro",
    href: "/participe",
    color: "var(--color-brand-terracotta)",
  },
];

export default function Home() {
  return (
    <PageLayout>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background gradient */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "linear-gradient(135deg, oklch(0.96 0.04 25) 0%, oklch(0.98 0.02 75) 50%, oklch(0.94 0.04 240) 100%)",
          }}
        />
        {/* Decorative circles */}
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-20 z-0" style={{ background: "var(--color-brand-yellow)", filter: "blur(80px)" }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-15 z-0" style={{ background: "var(--color-brand-blue)", filter: "blur(80px)" }} />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh] py-16">
            {/* Left: Text */}
            <div>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={0}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                style={{ backgroundColor: "var(--color-brand-red-light)", color: "var(--color-brand-red)" }}
              >
                <MapPin className="w-4 h-4" />
                Brasil ↔ Angola
              </motion.div>

              <motion.h1
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={1}
                className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] mb-6"
                style={{ fontFamily: "'Fraunces', serif", color: "var(--color-brand-dark)" }}
              >
                Uma carta pode{" "}
                  <span style={{ color: "var(--color-brand-red)" }}>mudar</span>{" "}
                  o{" "}
                  <span
                    className="italic"
                    style={{ color: "var(--color-brand-blue)" }}
                  >
                    mundo
                  </span>
                </motion.h1>

                <motion.p
                  initial="hidden"
                  animate="visible"
                  variants={fadeUp}
                  custom={2}
                  className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-lg"
                >
                  O Pontes de Papel conecta estudantes do Brasil e de Angola através da troca de cartas,
                construindo pontes de empatia, compreensão e amizade entre crianças de dois continentes.
              </motion.p>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={3}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/participe"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                  style={{ backgroundColor: "var(--color-brand-red)" }}
                >
                  Leve a sua escola
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/sobre"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold border-2 hover:bg-brand-cream transition-all"
                  style={{ borderColor: "var(--color-brand-dark)", color: "var(--color-brand-dark)" }}
                >
                  Saiba mais
                </Link>
              </motion.div>

              {/* Handwritten accent */}
              <motion.p
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={4}
                className="mt-8 text-xl"
                style={{ fontFamily: "'Caveat', cursive", color: "var(--color-brand-terracotta)" }}
              >
                "Porque toda criança merece conhecer o mundo além da sua janela."
              </motion.p>
            </div>

            {/* Right: Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={HERO_IMG}
                  alt="Crianças do Brasil e Angola trocando cartas"
                  className="w-full h-auto object-cover"
                />
                {/* Overlay badge */}
                <div
                  className="absolute bottom-4 left-4 right-4 rounded-2xl p-4 backdrop-blur-sm"
                  style={{ backgroundColor: "rgba(255,255,255,0.92)" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {["var(--color-brand-red)", "var(--color-brand-yellow)", "var(--color-brand-blue)"].map((c, i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground">Projeto em expansão</p>
                      <p className="text-xs text-muted-foreground">Escolas do Brasil e Angola</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating envelope decoration */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-16 h-16 rounded-2xl shadow-lg flex items-center justify-center"
                style={{ backgroundColor: "var(--color-brand-yellow)" }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="5" width="20" height="14" rx="2" stroke="white" strokeWidth="1.5"/>
                  <path d="M2 7L12 13L22 7" stroke="white" strokeWidth="1.5"/>
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 md:h-20" style={{ display: "block" }}>
            <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z" fill="var(--color-brand-cream)" />
          </svg>
        </div>
      </section>

      {/* ── WHAT IS ── */}
      <section style={{ backgroundColor: "var(--color-brand-cream)" }} className="py-20 md:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--color-brand-terracotta)" }}>
                O Projeto
              </p>
              <h2 className="section-heading text-4xl md:text-5xl font-black mb-8" style={{ fontFamily: "'Fraunces', serif" }}>
                O que é Pontes de Papel?
              </h2>
              <div className="mt-10 space-y-5 text-muted-foreground leading-relaxed">
                <p className="text-base md:text-lg">
                  Pontes de Papel é uma iniciativa de intercâmbio cultural que usa a carta escrita à mão 
                  como ferramenta pedagógica para conectar estudantes de escolas brasileiras e angolanas.
                </p>
                <p className="text-base md:text-lg">
                  Mais do que um exercício de escrita, cada carta é uma janela para outra realidade. 
                  Ao escrever e receber cartas, as crianças desenvolvem empatia, curiosidade pelo mundo 
                  e consciência sobre a diversidade que nos une como seres humanos.
                </p>
                <p className="text-base md:text-lg">
                  O projeto nasce da crença de que o preconceito se dissolve no contato real com o outro — 
                  e que nunca é cedo demais para começar a construir pontes.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/sobre"
                  className="inline-flex items-center gap-2 font-bold hover:gap-3 transition-all"
                  style={{ color: "var(--color-brand-red)" }}
                >
                  Conheça a história completa <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img src={MAP_IMG} alt="Mapa conectando Brasil e Angola" className="w-full h-auto" />
              </div>
              {/* Stats cards */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: "var(--color-brand-red-light)" }}>
                  <Globe className="w-6 h-6" style={{ color: "var(--color-brand-red)" }} />
                </div>
                <div>
                  <p className="font-black text-xl" style={{ fontFamily: "'Fraunces', serif" }}>2 países</p>
                  <p className="text-xs text-muted-foreground">1 conexão</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--color-brand-terracotta)" }}>
              O Processo
            </p>
            <h2 className="section-heading centered text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              Como funciona?
            </h2>
            <p className="mt-8 text-muted-foreground max-w-2xl mx-auto text-lg">
              Em quatro etapas simples, escolas de dois continentes se tornam parceiras 
              em uma jornada de descoberta e conexão humana.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="envelope-card rounded-2xl p-6 border border-border"
                style={{ backgroundColor: step.bg }}
              >
                <div
                  className="step-number mb-4 text-white"
                  style={{ backgroundColor: step.color }}
                >
                  {step.number}
                </div>
                <h3 className="font-black text-lg mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-12"
          >
            <Link
              href="/como-funciona"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold border-2 hover:bg-brand-cream transition-all"
              style={{ borderColor: "var(--color-brand-blue)", color: "var(--color-brand-blue)" }}
            >
              Ver o processo completo <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── WHY IT MATTERS ── */}
      <section
        className="py-20 md:py-28 relative overflow-hidden"
        style={{ backgroundColor: "oklch(0.18 0.02 260)" }}
      >
        {/* Background letters pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${LETTERS_IMG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="container relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--color-brand-yellow)" }}>
              Por que importa
            </p>
            <h2 className="section-heading centered text-4xl md:text-5xl font-black text-white" style={{ fontFamily: "'Fraunces', serif" }}>
              O impacto que buscamos
            </h2>
            <p className="mt-8 text-white/70 max-w-2xl mx-auto text-lg">
              Cada carta carrega o potencial de transformar a visão de mundo de uma criança — 
              e, com ela, o futuro das nossas sociedades.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="envelope-card rounded-2xl p-6 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${pillar.color}30` }}
                >
                  <pillar.icon className="w-6 h-6" style={{ color: pillar.color }} />
                </div>
                <h3 className="font-black text-lg text-white mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
                  {pillar.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Pull quote */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-16 text-center"
          >
            <p
              className="text-2xl md:text-3xl text-white/90 max-w-3xl mx-auto leading-relaxed"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              "O preconceito nasce do desconhecimento. A empatia nasce do encontro."
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── WHO IT'S FOR ── */}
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
              Para quem é
            </p>
            <h2 className="section-heading centered text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              Quem pode participar?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {audiences.map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="envelope-card bg-white rounded-3xl p-8 shadow-md border border-border"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <item.icon className="w-7 h-7" style={{ color: item.color }} />
                </div>
                <h3 className="font-black text-2xl mb-4" style={{ fontFamily: "'Fraunces', serif" }}>
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{item.description}</p>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 font-bold text-sm hover:gap-3 transition-all"
                  style={{ color: item.color }}
                >
                  {item.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHILDREN IMAGE SECTION ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img src={CHILDREN_IMG} alt="Estudantes escrevendo cartas" className="w-full h-auto" />
              </div>
              <div
                className="absolute -bottom-4 -right-4 rounded-2xl p-5 shadow-xl"
                style={{ backgroundColor: "var(--color-brand-yellow)" }}
              >
                <p className="font-black text-white text-2xl" style={{ fontFamily: "'Fraunces', serif" }}>100%</p>
                <p className="text-white/80 text-xs font-semibold">Gratuito para escolas</p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--color-brand-terracotta)" }}>
                Nossa missão
              </p>
              <h2 className="text-4xl md:text-5xl font-black mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
                Educação que vai além das fronteiras
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5 text-lg">
                Acreditamos que a educação mais poderosa acontece quando as crianças se encontram — 
                mesmo que através de um papel e uma caneta. O Pontes de Papel é completamente gratuito 
                para as escolas participantes.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
                Oferecemos materiais pedagógicos, suporte para educadores e uma comunidade de escolas 
                comprometidas com a formação de cidadãos globais, empáticos e conscientes.
              </p>
              <Link
                href="/impacto"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                style={{ backgroundColor: "var(--color-brand-blue)" }}
              >
                Ver o impacto <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section
        className="py-20 md:py-28 relative overflow-hidden"
        style={{ backgroundColor: "var(--color-brand-red)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <circle cx="50" cy="50" r="80" fill="white" />
            <circle cx="350" cy="350" r="120" fill="white" />
            <circle cx="350" cy="50" r="60" fill="white" />
          </svg>
        </div>
        <div className="container relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p
              className="text-2xl text-white/80 mb-4"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              Pronto para construir pontes?
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
              Leve o Pontes de Papel<br />para a sua escola
            </h2>
                   <p className="mt-8 text-white/70 max-w-2xl mx-auto text-lg">
                Junte-se a uma rede de voluntários que acreditam no poder da conexão humana para transformar a educação e o futuro das nossas crianças.ianças.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/participe"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg bg-white hover:bg-brand-cream shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                style={{ color: "var(--color-brand-red)" }}
              >
                Quero participar <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg border-2 border-white text-white hover:bg-white/10 transition-all"
              >
                Fale conosco
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
