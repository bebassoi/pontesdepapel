/* =============================================================
   GET INVOLVED PAGE — Pontes de Papel
   Design: Warm Storytelling + Paper Craft Aesthetic
   Sections: Schools, Volunteers, Partners, FAQ
   ============================================================= */

import { useState } from "react";
import { motion, type Transition } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Heart, Star, CheckCircle, ChevronDown } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { toast } from "sonner";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] } as Transition,
  }),
};

const schoolBenefits = [
  "Participação 100% gratuita",
  "Roteiros de aula prontos para usar",
  "Suporte direto durante todo o projeto",
  "Certificado de participação para a escola",
  "Comunidade de educadores engajados",
];

const faqItems = [
  {
    q: "Qual é a faixa etária indicada para o projeto?",
    a: "O Pontes de Papel é recomendado para estudantes entre 8 e 14 anos (Ensino Fundamental I e II). No entanto, o projeto pode ser adaptado para outras faixas etárias com orientação da nossa equipe.",
  },
  {
    q: "O projeto tem algum custo para a escola?",
    a: "Não. A participação é completamente gratuita para todas as escolas. O Pontes de Papel acredita que o acesso à educação intercultural não deve ser uma questão de recursos financeiros.",
  },
  {
    q: "Quanto tempo dura o projeto?",
    a: "Um ciclo completo do projeto dura entre 6 e 8 semanas, incluindo preparação, escrita, envio, recebimento e reflexão. O cronograma é flexível e pode ser adaptado ao calendário escolar.",
  },
  {
    q: "As cartas são enviadas fisicamente ou digitalmente?",
    a: "As cartas são digitalizadas e enviadas por e-mail para agilizar o processo e reduzir custos. Porém, incentivamos que os alunos escrevam à mão para preservar o aspecto pessoal e afetivo da carta.",
  },
  {
    q: "Como minha escola é pareada com uma escola parceira?",
    a: "Após a inscrição, nossa equipe faz o pareamento considerando faixa etária, número de alunos e disponibilidade. Buscamos criar conexões equilibradas para que cada aluno tenha um correspondente.",
  },
  {
    q: "Posso participar como voluntário mesmo sem ser professor?",
    a: "Sim! Em breve abriremos inscrições para voluntários em diferentes funções — facilitadores, revisores e embaixadores. Qualquer pessoa comprometida com a educação e a diversidade pode contribuir. A idade mínima para ser voluntário no Pontes de Papel é de 14 anos. Ou seja, você pode se inscrever a partir dessa idade para contribuir com o projeto.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        onClick={() => setOpen(!open)}
      >
        <span className="font-semibold text-foreground">{q}</span>
        <ChevronDown
          className={`w-5 h-5 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          style={{ color: "var(--color-brand-red)" }}
        />
      </button>
      {open && (
        <p className="pb-5 text-muted-foreground leading-relaxed text-sm">{a}</p>
      )}
    </div>
  );
}

export default function GetInvolved() {
  const [schoolForm, setSchoolForm] = useState({
    name: "", school: "", city: "", email: "", grade: "", students: "", message: "",
  });
  const [volunteerForm, setVolunteerForm] = useState({
    name: "", email: "", role: "", message: "",
  });
  const [schoolSubmitted, setSchoolSubmitted] = useState(false);
  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);

  const handleSchoolSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSchoolSubmitted(true);
    toast.success("Inscrição enviada! Entraremos em contato em breve.");
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVolunteerSubmitted(true);
    toast.success("Interesse registrado! Avisaremos quando as inscrições abrirem.");
  };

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
              Participe
            </p>
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
              Faça parte dessa história
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Seja como escola parceira, voluntário ou apoiador — há um lugar para você 
              no Pontes de Papel.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 md:h-14" style={{ display: "block" }}>
            <path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,35 1440,30 L1440,60 L0,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── SCHOOLS SECTION ── */}
      <section className="py-20 md:py-28 bg-white" id="escolas">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6"
                style={{ backgroundColor: "var(--color-brand-red-light)", color: "var(--color-brand-red)" }}
              >
                <BookOpen className="w-4 h-4" />
                Para escolas
              </div>
              <h2 className="section-heading text-4xl md:text-5xl font-black mb-10" style={{ fontFamily: "'Fraunces', serif" }}>
                Inscreva sua escola
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                Abra as portas da sua escola para o mundo. O Pontes de Papel oferece uma experiência 
                intercultural completa, com suporte pedagógico e sem nenhum custo para a instituição.
              </p>

              <div className="space-y-3 mb-8">
                {schoolBenefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: "var(--color-brand-red)" }} />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              <div
                className="rounded-2xl p-5 border-l-4"
                style={{ backgroundColor: "var(--color-brand-cream)", borderColor: "var(--color-brand-yellow)" }}
              >
                <p className="text-sm font-semibold mb-1">Próximas turmas</p>
                <p className="text-muted-foreground text-sm">
                  As inscrições para o próximo ciclo estão abertas. Vagas limitadas para garantir 
                  qualidade no pareamento entre escolas.
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
            >
              {schoolSubmitted ? (
                <div className="rounded-3xl p-10 text-center" style={{ backgroundColor: "var(--color-brand-red-light)" }}>
                  <div className="text-5xl mb-4">✉️</div>
                  <h3 className="text-2xl font-black mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
                    Inscrição recebida!
                  </h3>
                  <p className="text-muted-foreground">
                    Obrigado pelo interesse! Nossa equipe entrará em contato em até 5 dias úteis 
                    com as próximas etapas.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSchoolSubmit}
                  className="rounded-3xl border border-border p-8 shadow-sm space-y-5"
                >
                  <h3 className="text-xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
                    Formulário de inscrição
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1.5">Seu nome *</label>
                      <input
                        type="text"
                        required
                        value={schoolForm.name}
                        onChange={(e) => setSchoolForm({ ...schoolForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                        style={{ focusRingColor: "var(--color-brand-red)" } as React.CSSProperties}
                        placeholder="Nome completo"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1.5">Nome da escola *</label>
                      <input
                        type="text"
                        required
                        value={schoolForm.school}
                        onChange={(e) => setSchoolForm({ ...schoolForm, school: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                        placeholder="Escola Municipal..."
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1.5">Cidade / Estado / País *</label>
                      <input
                        type="text"
                        required
                        value={schoolForm.city}
                        onChange={(e) => setSchoolForm({ ...schoolForm, city: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                        placeholder="São Paulo, SP"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1.5">E-mail *</label>
                      <input
                        type="email"
                        required
                        value={schoolForm.email}
                        onChange={(e) => setSchoolForm({ ...schoolForm, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                        placeholder="professor@escola.edu.br"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1.5">Cargo na Instituição</label>
                      <input
                        type="text"
                        value={schoolForm.grade}
                        onChange={(e) => setSchoolForm({ ...schoolForm, grade: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                        placeholder="Ex: Diretor"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1.5">Nº de alunos</label>
                      <input
                        type="number"
                        value={schoolForm.students}
                        onChange={(e) => setSchoolForm({ ...schoolForm, students: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                        placeholder="Ex: 30"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Mensagem (opcional)</label>
                    <textarea
                      value={schoolForm.message}
                      onChange={(e) => setSchoolForm({ ...schoolForm, message: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm resize-none"
                      placeholder="Conte-nos sobre sua turma ou dúvidas..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full font-bold text-white shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                    style={{ backgroundColor: "var(--color-brand-red)" }}
                  >
                    Enviar inscrição <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VOLUNTEERS SECTION ── */}
      <section style={{ backgroundColor: "var(--color-brand-cream)" }} className="py-20 md:py-28" id="voluntarios">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              {volunteerSubmitted ? (
                <div className="rounded-3xl p-10 text-center" style={{ backgroundColor: "var(--color-brand-blue-light)" }}>
                  <div className="text-5xl mb-4">🌍</div>
                  <h3 className="text-2xl font-black mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
                    Interesse registrado!
                  </h3>
                  <p className="text-muted-foreground">
                    Ótimo! Entraremos em contato quando as inscrições para voluntários estiverem abertas.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleVolunteerSubmit}
                  className="rounded-3xl border border-border p-8 shadow-sm space-y-5 bg-white"
                >
                  <h3 className="text-xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
                    Manifeste seu interesse
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    As inscrições para voluntários ainda não estão abertas, mas você pode registrar 
                    seu interesse e ser o primeiro a saber quando abrirmos.
                  </p>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Nome completo *</label>
                    <input
                      type="text"
                      required
                      value={volunteerForm.name}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Idade</label>
                    <input
                      type="text"
                      value={volunteerForm.email}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                      placeholder="Sua idade"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">E-mail *</label>
                    <input
                      type="email"
                      required
                      value={volunteerForm.email}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                      placeholder="seu@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Cidade / Estado / País *</label>
                    <input
                      type="text"
                      required
                      value={volunteerForm.role}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, role: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                      placeholder="Ex: São Paulo, São Paulo, Brasil"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Por que quer participar?</label>
                    <textarea
                      value={volunteerForm.message}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, message: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm resize-none"
                      placeholder="Conte-nos sobre sua motivação..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full font-bold text-white shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                    style={{ backgroundColor: "var(--color-brand-blue)" }}
                  >
                    Registrar interesse <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
            >
              <h2 className="section-heading text-4xl md:text-5xl font-black mb-10" style={{ fontFamily: "'Fraunces', serif" }}>
                Seja voluntário
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                O Pontes de Papel é movido por pessoas que acreditam no poder da educação 
                e da conexão humana. Se você quer contribuir com seu tempo e talento, 
                há um lugar para você aqui.
              </p>

            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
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
              Dúvidas frequentes
            </p>
            <h2 className="section-heading centered text-4xl md:text-5xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
              Perguntas frequentes
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="rounded-3xl border border-border p-6 md:p-8"
            >
              {faqItems.map((item, i) => (
                <FAQItem key={i} q={item.q} a={item.a} />
              ))}
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center mt-10"
            >
              <p className="text-muted-foreground mb-4">Não encontrou sua resposta?</p>
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 font-bold hover:gap-3 transition-all"
                style={{ color: "var(--color-brand-red)" }}
              >
                Entre em contato <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
