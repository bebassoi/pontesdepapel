/*
   TEAM PAGE — Pontes de Papel
   Design: Warm Storytelling + Paper Craft Aesthetic
   Sections: Founders, Team, Join Us
   ============================================================= */

import { motion, type Transition } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Linkedin, Mail, Heart } from "lucide-react";
import PageLayout from "@/components/PageLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] } as Transition,
  }),
};

const founders = [
  {
    name: "Anna Clara Passos",
    role: "Fundadora e Diretora",
    bio: "Estudante e líder de iniciativas de impacto social, Anna é profundamente interessada em relações internacionais e educação. Diante da presença do preconceito no cotidiano e na formação social, fundou o Pontes de Papel com o propósito de transformar essa realidade desde a base, promovendo empatia, respeito e conexão entre jovens de diferentes contextos.",
    initials: "AP",
    photo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/anna-clara-profile_e4d06e1e.png",
    color: "var(--color-brand-red)",
    bg: "var(--color-brand-red-light)",
    linkedin: "#",
    email: "anna@pontesdepapel.org",
  },
  {
    name: "Beatriz Bassoi",
    role: "Co-fundadora & Líder de Ponte",
    bio: "Beatriz Bassoi é estudante e protagonista em iniciativas de impacto social, com grande interesse em relações internacionais e no papel transformador da educação. Por meio da promoção do diálogo, da empatia e da conexão entre jovens de diferentes realidades, Beatriz atua na construção de espaços mais inclusivos e conscientes, acreditando na educação como ferramenta central de mudança social.",
    initials: "BB",
    photo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/beatriz-bassoi-profile_92799072.png",
    color: "var(--color-brand-blue)",
    bg: "var(--color-brand-blue-light)",
    linkedin: "#",
    email: "beatriz@pontesdepapel.org",
  },
];

const team = [
  {
    name: "Anna Clara Passos",
    role: "Fundadora e Diretora",
    bio: "Além de fundadora, Anna Clara é responsável pelos processos administrativos do Pontes de Papel, atuando na estruturação, organização e desenvolvimento estratégico da iniciativa.",
    initials: "AP",
    photo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/anna-clara-profile_e4d06e1e.png",
    color: "var(--color-brand-terracotta)",
    bg: "oklch(0.95 0.04 35)",
  },
  {
    name: "Beatriz Bassoi",
    role: "Líder de Ponte",
    bio: "Beatriz Bassoi também atua como Líder de Pontes, sendo responsável pela articulação com escolas, aplicação da jornada nas salas de aula e condução das atividades junto aos estudantes em sua cidade, Belo Horizonte, Minas Gerais.",
    initials: "BB",
    photo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/beatriz-bassoi-profile_92799072.png",
    color: "var(--color-brand-yellow)",
    bg: "var(--color-brand-yellow-light)",
  },
  {
    name: "Guilherme Zaza",
    role: "Líder de Ponte",
    bio: "Guilherme Zaza é o primeiro Líder de Pontes da Angola, sendo o facilitador de escolas e jornada em Luanda. Além disso, ele é responsável pela administração do projeto e recrutamento de voluntários em Angola, objetivando expandir o projeto no país.",
    initials: "GZ",
    photo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663535222068/VBv5UcjnFbAFHwgyrexqnd/guilherme-zaza-profile_7b03aa37.png",
    color: "var(--color-brand-red)",
    bg: "var(--color-brand-red-light)",
  }
];

function TeamCard({
  member,
  isFounder = false,
  index,
}: {
  member: typeof founders[0] | typeof team[0];
  isFounder?: boolean;
  index: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      custom={index}
      className={`envelope-card rounded-3xl p-6 md:p-8 border border-border bg-white shadow-sm ${isFounder ? "lg:p-10" : ""}`}
    >
      <div className="flex items-start gap-4 mb-5">
        <div
          className={`rounded-2xl flex items-center justify-center font-black text-white flex-shrink-0 overflow-hidden ${isFounder ? "w-20 h-20 text-2xl" : "w-14 h-14 text-lg"}`}
          style={{ backgroundColor: member.color, fontFamily: "'Fraunces', serif" }}
        >
          {"photo" in member && (member as any).photo ? (
            <img
              src={(member as any).photo}
              alt={member.name}
              className="w-full h-full object-cover"
            />
          ) : (
            member.initials
          )}
        </div>
        <div>
          <h3 className={`font-black ${isFounder ? "text-2xl" : "text-xl"}`} style={{ fontFamily: "'Fraunces', serif" }}>
            {member.name}
          </h3>
          <p className="text-sm font-semibold mt-1" style={{ color: member.color }}>
            {member.role}
          </p>
        </div>
      </div>
      <p className="text-muted-foreground leading-relaxed text-sm mb-5">{member.bio}</p>
      {"linkedin" in member && (
        <div className="flex items-center gap-3">
          <a
            href={(member as typeof founders[0]).linkedin}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            style={{ backgroundColor: `${member.color}20` }}
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" style={{ color: member.color }} />
          </a>
          <a
            href={`mailto:${(member as typeof founders[0]).email}`}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            style={{ backgroundColor: `${member.color}20` }}
            aria-label="E-mail"
          >
            <Mail className="w-4 h-4" style={{ color: member.color }} />
          </a>
        </div>
      )}
    </motion.div>
  );
}

export default function Team() {
  return (
    <PageLayout>
      {/* ── PAGE HERO ── */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, oklch(0.96 0.04 35) 0%, oklch(0.98 0.02 75) 60%, oklch(0.95 0.04 240) 100%)",
        }}
      >
        <div className="container relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-3xl"
          >
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--color-brand-red)" }}>
              Conheça nossa equipe
            </p>
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
              Pessoas apaixonadas por mudança
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              O Pontes de Papel é feito por pessoas que acreditam no poder transformador da educação e da empatia. 
              Conheça quem está por trás dessa iniciativa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── FOUNDERS ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--color-brand-blue)" }}>
              Fundadoras
            </p>
            <h2 className="section-heading text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              Quem começou tudo
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {founders.map((founder, i) => (
              <TeamCard key={i} member={founder} isFounder index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--color-brand-yellow)" }}>
              Equipe
            </p>
            <h2 className="section-heading text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              Líderes de Ponte
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {team.map((member, i) => (
              <TeamCard key={i} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── JOIN US ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto"
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6"
              style={{ backgroundColor: "var(--color-brand-red-light)", color: "var(--color-brand-red)" }}
            >
              <Heart className="w-4 h-4" />
              Junte-se a nós
            </div>
            <h2 className="section-heading text-4xl md:text-5xl font-black mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
              Quer fazer parte dessa história?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Se você acredita no poder da educação e quer contribuir para transformar realidades, 
              há um lugar para você no Pontes de Papel.
            </p>
            <Link
              href="/participe"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              style={{ backgroundColor: "var(--color-brand-red)" }}
            >
              Manifeste seu interesse
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
