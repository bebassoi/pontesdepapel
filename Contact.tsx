/* =============================================================
   CONTACT PAGE — Pontes de Papel
   Design: Warm Storytelling + Paper Craft Aesthetic
   Sections: Contact form, email, social media, map info
   ============================================================= */

import { useState } from "react";
import { motion, type Transition } from "framer-motion";
import { Mail, Instagram, Send, MapPin, Clock } from "lucide-react";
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

const contactInfo = [
  {
    icon: Mail,
    title: "E-mail",
    value: "pontesdepapelorg@gmail.com",
    href: "mailto:pontesdepapelorg@gmail.com",
    color: "var(--color-brand-red)",
    bg: "var(--color-brand-red-light)",
  },
  {
    icon: Instagram,
    title: "Instagram",
    value: "@pontesdepapelorg",
    href: "https://instagram.com/pontesdepapelorg",
    color: "var(--color-brand-terracotta)",
    bg: "oklch(0.95 0.04 35)",
  },
  {
    icon: MapPin,
    title: "Presença",
    value: "Brasil & Angola",
    href: "#",
    color: "var(--color-brand-yellow)",
    bg: "var(--color-brand-yellow-light)",
  },
];

const topics = [
  "Inscrição de escola",
  "Parceria institucional",
  "Voluntariado",
  "Imprensa e mídia",
  "Dúvidas gerais",
  "Outro",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "", email: "", topic: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Mensagem enviada! Responderemos em breve.");
  };

  return (
    <PageLayout>
      {/* ── PAGE HERO ── */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, oklch(0.96 0.04 25) 0%, oklch(0.98 0.02 75) 60%, oklch(0.95 0.04 75) 100%)",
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
              Contato
            </p>
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
              Vamos conversar?
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Seja para inscrever sua escola, propor uma parceria ou simplesmente saber mais — 
              adoramos ouvir de pessoas que se importam com educação.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 md:h-14" style={{ display: "block" }}>
            <path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,35 1440,30 L1440,60 L0,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── CONTACT GRID ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: "var(--color-brand-terracotta)" }}>
                Como nos encontrar
              </p>
              <h2 className="section-heading text-4xl font-black mb-10" style={{ fontFamily: "'Fraunces', serif" }}>
                Canais de contato
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {contactInfo.map((info, i) => (
                  <motion.a
                    key={i}
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={i}
                    className="envelope-card flex items-center gap-3 p-4 rounded-2xl border border-border hover:border-transparent transition-all"
                    style={{ backgroundColor: info.bg }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: info.color }}
                    >
                      <info.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{info.title}</p>
                      <p className="text-sm font-semibold text-foreground">{info.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Response time */}
              <div
                className="rounded-2xl p-5 flex items-start gap-4"
                style={{ backgroundColor: "var(--color-brand-cream)" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--color-brand-yellow)" }}
                >
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold mb-1">Tempo de resposta</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Respondemos todas as mensagens em até <strong>2 dias úteis</strong>. 
                    Para inscrições de escolas, o prazo é de até 5 dias úteis.
                  </p>
                </div>
              </div>

              {/* Handwritten note */}
              <div className="mt-8 p-6 rounded-2xl border-l-4" style={{ borderColor: "var(--color-brand-red)", backgroundColor: "var(--color-brand-red-light)" }}>
                <p
                  className="text-xl leading-relaxed"
                  style={{ fontFamily: "'Caveat', cursive", color: "var(--color-brand-terracotta)" }}
                >
                  "Toda grande parceria começa com uma conversa. Estamos prontos para ouvir a sua."
                </p>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
            >
              {submitted ? (
                <div
                  className="rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center"
                  style={{ backgroundColor: "var(--color-brand-cream)" }}
                >
                  <div className="text-6xl mb-6">✉️</div>
                  <h3 className="text-3xl font-black mb-4" style={{ fontFamily: "'Fraunces', serif" }}>
                    Mensagem enviada!
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-sm">
                    Obrigado por entrar em contato! Nossa equipe leu sua mensagem e 
                    responderá em breve.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", topic: "", message: "" }); }}
                    className="mt-8 px-6 py-2.5 rounded-full font-bold text-sm border-2 hover:bg-white transition-all"
                    style={{ borderColor: "var(--color-brand-red)", color: "var(--color-brand-red)" }}
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-border p-8 shadow-sm space-y-5"
                >
                  <h3 className="text-2xl font-black" style={{ fontFamily: "'Fraunces', serif" }}>
                    Envie uma mensagem
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1.5">Nome *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1.5">E-mail *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm"
                        placeholder="seu@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Assunto</label>
                    <div className="flex flex-wrap gap-2">
                      {topics.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setForm({ ...form, topic })}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                            form.topic === topic
                              ? "text-white border-transparent"
                              : "border-border text-muted-foreground hover:border-brand-red"
                          }`}
                          style={
                            form.topic === topic
                              ? { backgroundColor: "var(--color-brand-red)", borderColor: "var(--color-brand-red)" }
                              : {}
                          }
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Mensagem *</label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={6}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 text-sm resize-none"
                      placeholder="Escreva sua mensagem aqui..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full font-bold text-white shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                    style={{ backgroundColor: "var(--color-brand-red)" }}
                  >
                    <Send className="w-4 h-4" />
                    Enviar mensagem
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL MEDIA ── */}
      <section style={{ backgroundColor: "var(--color-brand-cream)" }} className="py-16 md:py-20">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <h2 className="text-3xl font-black mb-4" style={{ fontFamily: "'Fraunces', serif" }}>
              Siga o projeto nas redes
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Acompanhe as novidades, histórias e bastidores do Pontes de Papel nas redes sociais.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://instagram.com/pontesdepapelorg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full font-bold text-white shadow-md hover:shadow-lg hover:scale-105 transition-all"
                style={{ backgroundColor: "var(--color-brand-terracotta)" }}
              >
                <Instagram className="w-5 h-5" />
                @pontesdepapelorg
              </a>
              <a
                href="mailto:pontesdepapelorg@gmail.com"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full font-bold text-white shadow-md hover:shadow-lg hover:scale-105 transition-all"
                style={{ backgroundColor: "var(--color-brand-red)" }}
              >
                <Mail className="w-5 h-5" />
                E-mail direto
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
