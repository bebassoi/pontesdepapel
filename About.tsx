/* =============================================================
   ABOUT PAGE — Pontes de Papel
   Design: Warm Storytelling + Paper Craft Aesthetic
   Sections: Hero, Story, Mission/Vision/Values, Why Brazil & Angola
   ============================================================= */

import { motion, type Transition } from "framer-motion";
import { Heart, Globe, Lightbulb, Users } from "lucide-react";
import PageLayout from "@/components/PageLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] } as Transition,
  }),
};

const MAP_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/map-connection-jLHreJrrcMRcuhUvBpxtVv.webp";

export default function About() {
  return (
    <PageLayout>
      {/* ── PAGE HERO ── */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, oklch(0.96 0.04 75) 0%, oklch(0.98 0.02 75) 50%, oklch(0.95 0.04 35) 100%)",
        }}
      >
        <div className="container relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-3xl"
          >
            <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: "var(--color-brand-terracotta)" }}>
              Sobre o Projeto
            </p>
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
              A história por trás das pontes de papel
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Pontes de Papel nasceu de uma inquietação profunda: por que é tão difícil para tanta gente 
              respeitar e abraçar o diferente? O projeto busca trabalhar empatia desde cedo, através da troca 
              de cartas entre estudantes do Brasil e de Angola.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 md:h-14" style={{ display: "block" }}>
            <path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,35 1440,30 L1440,60 L0,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── PROJECT STORY ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: "var(--color-brand-terracotta)" }}>
                Nossa história
              </p>
              <h2 className="section-heading text-4xl md:text-5xl font-black mb-10" style={{ fontFamily: "'Fraunces', serif" }}>
                De onde viemos
              </h2>
              <div className="space-y-5 text-muted-foreground leading-relaxed text-base md:text-lg">
                <p>
                  O Pontes de Papel surgiu da observação de um problema silencioso: muitas crianças crescem ouvindo discursos de ódio e de discriminação contra o diferente — e, muitas vezes, passam a reproduzir esses estereótipos e preconceitos.
                </p>
                <p>
                  A ideia de usar cartas como ferramenta de conexão veio da crença no poder do contato humano 
                  direto. Diferente de uma pesquisa escolar ou de um vídeo assistido em sala, uma carta é pessoal. 
                  Ela tem nome, tem letra, tem sentimento. Ela cria um vínculo real entre duas pessoas reais.
                </p>
                <p>
                  O projeto foi desenhado para ser simples o suficiente para qualquer escola implementar, 
                  mas profundo o suficiente para deixar marcas duradouras em quem participa. Cada carta trocada 
                  é um tijolo a mais na construção de um mundo mais empático.
                </p>
              </div>
              <blockquote
                className="mt-8 border-l-4 pl-6 py-2"
                style={{ borderColor: "var(--color-brand-yellow)" }}
              >
                <p className="text-xl leading-relaxed" style={{ fontFamily: "'Caveat', cursive", color: "var(--color-brand-terracotta)" }}>
                  "Da mesma forma que o ódio é cultivado, o amor também é. O Pontes de Papel nasce para ensinar sobre amor e respeito." — Anna Clara Passos, fundadora do Pontes de Papel.
                </p>
              </blockquote>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:sticky lg:top-24"
            >
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img src={MAP_IMG} alt="Mapa Brasil e Angola" className="w-full h-auto" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MISSION / VISION ── */}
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
              Propósito
            </p>
            <h2 className="section-heading centered text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              Missão, Visão e Valores
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
              className="rounded-3xl p-8 text-white"
              style={{ backgroundColor: "var(--color-brand-red)" }}
            >
              <div className="text-4xl mb-4">✉️</div>
              <h3 className="text-2xl font-black mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
                Missão
              </h3>
              <p className="leading-relaxed">
                Conectar estudantes do Brasil e de Angola através da troca de cartas, promovendo empatia, 
                compreensão intercultural e redução de preconceitos desde a infância.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="rounded-3xl p-8 text-white"
              style={{ backgroundColor: "var(--color-brand-blue)" }}
            >
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-2xl font-black mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
                Visão
              </h3>
              <p className="leading-relaxed">
                Um mundo onde as crianças crescem livres de preconceitos, reconhecendo a beleza e o valor 
                da diversidade, e onde o respeito mútuo é a base de todas as relações.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-white rounded-3xl p-8 md:p-12 border border-border"
          >
            <h3 className="text-2xl font-black mb-8 text-center" style={{ fontFamily: "'Fraunces', serif" }}>
              Nossos Valores
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Empatia",
                  description: "Colocamo-nos no lugar do outro e reconhecemos a humanidade em cada pessoa.",
                  color: "var(--color-brand-red)",
                },
                {
                  icon: Globe,
                  title: "Inclusão",
                  description: "Acreditamos que todos têm direito a voz e que a diversidade nos fortalece.",
                  color: "var(--color-brand-blue)",
                },
                {
                  icon: Lightbulb,
                  title: "Educação",
                  description: "Investimos em educação como ferramenta de transformação social e pessoal.",
                  color: "var(--color-brand-terracotta)",
                },
                {
                  icon: Users,
                  title: "Colaboração",
                  description: "Nenhuma ponte é construída sozinha. Trabalhamos juntos para um objetivo comum.",
                  color: "var(--color-brand-yellow)",
                },
              ].map((value, i) => (
                <motion.div
                  key={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i}
                  className="flex gap-4"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${value.color}20` }}
                  >
                    <value.icon className="w-6 h-6" style={{ color: value.color }} />
                  </div>
                  <div>
                    <h4 className="font-black mb-2" style={{ fontFamily: "'Fraunces', serif" }}>
                      {value.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── WHY BRAZIL & ANGOLA ── */}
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
              Conexão
            </p>
            <h2 className="section-heading centered text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              Por que Brasil e Angola?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="space-y-6"
            >
              {[
                {
                  title: "Língua Compartilhada",
                  description: "Brasil e Angola compartilham o português como língua oficial, o que elimina barreiras linguísticas e torna a troca de cartas imediata e acessível para qualquer estudante alfabetizado.",
                  color: "var(--color-brand-red)",
                },
                {
                  title: "Laços Históricos",
                  description: "Nossos países compartilham uma história profunda, marcada pela colonização, pela resistência e pela construção de identidades únicas. É hora de reconhecer essas conexões.",
                  color: "var(--color-brand-blue)",
                },
                {
                  title: "Realidades Diferentes",
                  description: "Apesar dos laços, Brasil e Angola vivem realidades muito distintas. Essa diferença é exatamente o que torna o projeto valioso — conhecer o outro em sua totalidade.",
                  color: "var(--color-brand-terracotta)",
                },
                {
                  title: "Potencial de Impacto",
                  description: "Ambos os países têm populações jovens e crescentes. Investir em empatia desde cedo é investir no futuro de duas nações.",
                  color: "var(--color-brand-yellow)",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i}
                  className="flex gap-4 p-6 rounded-2xl border border-border"
                  style={{ backgroundColor: `${item.color}08` }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 font-black text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="font-black mb-2" style={{ fontFamily: "'Fraunces', serif" }}>
                      {item.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div
                className="rounded-3xl p-8 text-white"
                style={{ backgroundColor: "var(--color-brand-blue)" }}
              >
                <h3 className="text-3xl font-black mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
                  Uma ponte entre continentes
                </h3>
                <p className="leading-relaxed mb-6">
                  Quando uma criança brasileira escreve para uma criança angolana, ela não está apenas 
                  trocando palavras. Ela está dizendo: "Você existe, você importa, e eu quero conhecer sua história."
                </p>
                <p className="text-white/80">
                  Essa é a essência do Pontes de Papel. Não é um projeto sobre Brasil ou sobre Angola. 
                  É um projeto sobre a humanidade que nos une.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
