/* =============================================================
   HOW IT WORKS PAGE — Pontes de Papel
   Design: Warm Storytelling + Paper Craft Aesthetic
   Sections: Journey steps, student role, educator role, volunteers
   ============================================================= */

import { motion, type Transition } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Heart, Star, CheckCircle } from "lucide-react";
import PageLayout from "@/components/PageLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] } as Transition,
  }),
};

const CHILDREN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/children-writing-TH4mQ56YB6TJfHbRzuwCeA.webp";

const journey = [
  {
    step: "01",
    phase: "CONTRATO",
    title: "Duas escolas fecham contrato",
    description: "Dois voluntários, um brasileiro e outro angolano, contatam uma escola em suas respectivas comunidades e apresentam o projeto, para então fechar contrato.",
    details: ["Contato com escolas", "Apresentação do projeto", "Assinar contrato"],
    color: "var(--color-brand-red)",
    bg: "var(--color-brand-red-light)",
  },
  {
    step: "02",
    phase: "Coleta de dados",
    title: "Coleta de dados",
    description: "Após a confirmação, os voluntários coletam dados em suas respectivas escolas, incluindo número de alunos por turma, quantidade de classes, etc. A partir disso, eles criam o cronograma de aulas e alinham a quantidade de alunos com a escola parceira no outro continente, para então produzir materiais de aplicação.",
    details: ["Coleta de dados", "Alinhamento com escola parceira", "Produção de materiais"],
    color: "var(--color-brand-yellow)",
    bg: "var(--color-brand-yellow-light)",
  },
  {
    step: "03",
    phase: "Aulas",
    title: "Aplicação da jornada",
    description: "A jornada é composta por 6 ciclos, sendo cada ciclo correspondete a uma aula semanal. O primeiro e último ciclo são, respectivamente, de introdução e encerramento do projeto, enquanto os demais são destinados à escrita das cartas.",
    details: ["6 ciclos semanais", "4 cartas produzidas", "Atividades culturais"],
    color: "var(--color-brand-blue)",
    bg: "var(--color-brand-blue-light)",
  },
  {
    step: "04",
    phase: "Escrita",
    title: "Produção das cartas",
    description: "Cada aluno escreve 4 cartas ao longo de quatro semanas, cada uma possui um Prompt norteador específico. Os estudantes compartilham experiências pessoais, história de vida, sonhos, sua realidade, e muito mais, tudo com apoio dos voluntários.",
    details: ["4 cartas ao longo de 4 semanas", "Prompts específicos", "Compartilham sua história, sonhos e realidade"],
    color: "var(--color-brand-terracotta)",
    bg: "oklch(0.95 0.04 35)",
  },
  {
    step: "05",
    phase: "Troca",
    title: "Troca de cartas",
    description: "Cada aluno troca digitalmente suas cartas com a sua Dupla de Papel — um colega da escola parceira do outro continente. Eles recebem uma carta impressa por semana, e junto com a escrita referente ao Prompt, também respondem e interagem com seus colegas.",
    details: ["Trocas digitais", "Cartas impressas", "Interação e engajamento"],
    color: "var(--color-brand-red)",
    bg: "var(--color-brand-red-light)",
  },
  {
    step: "06",
    phase: "Recebimento e reflexão",
    title: "Cartas atravessam o oceano",
    description: "Ao final da jornada, os alunos recebem as cartas originais escritas por suas Duplas de Papel como uma lembrança do projeto e de sua amizade internacional.",
    details: ["Cartas originais", "Registros finais", "Encerramento"],
    color: "var(--color-brand-blue)",
    bg: "var(--color-brand-blue-light)",
  },
];

const studentActivities = [
  {
    icon: BookOpen,
    title: "Estudantes",
    description: "Cada aluno participa ativamente escrevendo cartas, compartilhando sua história e respondendo às cartas de sua Dupla de Papel. É uma experiência de aprendizado através da escrita e da empatia.",
    points: [
      "Escrevem 4 cartas pessoais",
      "Compartilham sua realidade e sonhos",
      "Recebem cartas impressas de seus correspondentes",
      "Participam de atividades culturais",
      "Refletem sobre diferenças e semelhanças",
    ],
  },
  {
    icon: Users,
    title: "Voluntários",
    description: "Os voluntários são o coração do projeto. Eles coordenam as escolas, facilitam as aulas, apoiam os alunos na escrita e garantem que a jornada seja significativa e bem-executada.",
    points: [
      "Conectam escolas brasileiras e angolanas",
      "Facilitam as 6 aulas semanais",
      "Apoiam alunos na escrita das cartas",
      "Conduzem atividades culturais e reflexivas",
      "Coordenam o envio e recebimento de cartas",
    ],
  },
  {
    icon: Heart,
    title: "Educadores",
    description: "Professores e coordenadores trabalham junto aos voluntários para integrar o projeto ao currículo escolar, criando um espaço seguro e acolhedor para que os alunos se expressem.",
    points: [
      "Integram o projeto ao currículo",
      "Preparam os alunos para a experiência",
      "Facilitam as aulas com os voluntários",
      "Conduzem rodas de conversa e reflexão",
      "Acompanham o desenvolvimento dos alunos",
    ],
  },
];

export default function HowItWorks() {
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
              Entenda o processo
            </p>
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
              Como funciona uma Ponte de Papel
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
              A jornada é composta por 6 ciclos semanais, onde voluntários, educadores e alunos trabalham juntos 
              para criar conexões significativas entre Brasil e Angola.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 md:h-14" style={{ display: "block" }}>
            <path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,35 1440,30 L1440,60 L0,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── JOURNEY STEPS ── */}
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
              A jornada
            </p>
            <h2 className="section-heading centered text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              6 ciclos, 1 transformação
            </h2>
          </motion.div>

          <div className="space-y-8">
            {journey.map((step, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
              >
                <div className={`${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <div
                    className="rounded-3xl p-8 text-white h-full flex flex-col justify-center"
                    style={{ backgroundColor: step.color }}
                  >
                    <div className="text-6xl font-black mb-4" style={{ fontFamily: "'Fraunces', serif" }}>
                      {step.step}
                    </div>
                    <p className="text-sm font-bold uppercase tracking-widest mb-3 opacity-90">
                      {step.phase}
                    </p>
                    <h3 className="text-3xl font-black mb-4" style={{ fontFamily: "'Fraunces', serif" }}>
                      {step.title}
                    </h3>
                    <p className="text-white/90 leading-relaxed mb-6">
                      {step.description}
                    </p>
                    <ul className="space-y-2">
                      {step.details.map((detail, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className={`${i % 2 === 1 ? "md:order-1" : ""} hidden md:block`}>
                  <div
                    className="rounded-3xl p-12 text-center"
                    style={{ backgroundColor: step.bg }}
                  >
                    <div className="text-6xl mb-4">
                      {i === 0 && "🤝"}
                      {i === 1 && "📋"}
                      {i === 2 && "📚"}
                      {i === 3 && "✍️"}
                      {i === 4 && "💌"}
                      {i === 5 && "📮"}
                    </div>
                    <p className="text-sm text-muted-foreground font-semibold">Ciclo {step.step}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROLES & RESPONSIBILITIES ── */}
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
              Papéis e responsabilidades
            </p>
            <h2 className="section-heading centered text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              Quem faz o quê?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {studentActivities.map((activity, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="bg-white rounded-3xl p-8 shadow-md border border-border"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: i === 0 ? "var(--color-brand-blue-light)" : i === 1 ? "var(--color-brand-red-light)" : "var(--color-brand-yellow-light)" }}
                >
                  <activity.icon
                    className="w-8 h-8"
                    style={{
                      color: i === 0 ? "var(--color-brand-blue)" : i === 1 ? "var(--color-brand-red)" : "var(--color-brand-yellow)",
                    }}
                  />
                </div>
                <h3 className="text-2xl font-black mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
                  {activity.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {activity.description}
                </p>
                <ul className="space-y-3">
                  {activity.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Star
                        className="w-4 h-4 flex-shrink-0 mt-1"
                        style={{
                          color: i === 0 ? "var(--color-brand-blue)" : i === 1 ? "var(--color-brand-red)" : "var(--color-brand-yellow)",
                          fill: i === 0 ? "var(--color-brand-blue)" : i === 1 ? "var(--color-brand-red)" : "var(--color-brand-yellow)",
                        }}
                      />
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISUAL SECTION ── */}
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
                style={{ backgroundColor: "var(--color-brand-blue)" }}
              >
                <p className="font-black text-white text-2xl" style={{ fontFamily: "'Fraunces', serif" }}>6</p>
                <p className="text-white/80 text-xs font-semibold">Semanas de jornada</p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--color-brand-terracotta)" }}>
                O que torna especial
              </p>
              <h2 className="text-4xl md:text-5xl font-black mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
                Uma experiência transformadora
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Prompts Norteadores",
                    description: "Cada semana, um novo Prompt guia os alunos a explorar diferentes aspectos de suas vidas — desde rotina diária até sonhos e esperanças.",
                  },
                  {
                    title: "Duplas de Papel",
                    description: "Cada aluno é pareado com um correspondente específico, criando uma relação 1:1 que favorece conexão genuína e engajamento profundo.",
                  },
                  {
                    title: "Cartas Impressas",
                    description: "Ao final, os alunos recebem as cartas originais de seus correspondentes — um tesouro físico que marca a amizade construída.",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={i}
                    className="flex gap-4 p-4 rounded-xl border border-border"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 font-black text-white"
                      style={{ backgroundColor: i === 0 ? "var(--color-brand-red)" : i === 1 ? "var(--color-brand-blue)" : "var(--color-brand-yellow)" }}
                    >
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-black mb-1" style={{ fontFamily: "'Fraunces', serif" }}>
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section
        className="py-20 md:py-28 relative overflow-hidden"
        style={{ backgroundColor: "var(--color-brand-blue)" }}
      >
        <div className="container relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center text-white max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
              Pronto para começar?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Seja você uma escola querendo participar ou um voluntário querendo facilitar uma ponte, 
              estamos prontos para ajudar.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/participe"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white bg-white/20 hover:bg-white/30 transition-all border border-white/30"
              >
                Saiba como participar <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
