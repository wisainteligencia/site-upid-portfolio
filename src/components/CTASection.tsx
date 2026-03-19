import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

const CTASection = () => {
  const [form, setForm] = useState({ nome: "", empresa: "", email: "", whatsapp: "", objetivo: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch("https://formspree.io/f/xldqapwv", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: form.nome,
          empresa: form.empresa,
          email: form.email,
          whatsapp: form.whatsapp,
          objetivo: form.objetivo,
        }),
      });

      if (response.ok) {
        alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
        setForm({ nome: "", empresa: "", email: "", whatsapp: "", objetivo: "" });
      } else {
        alert("Erro ao enviar mensagem. Tente novamente.");
      }
    } catch (error) {
      alert("Erro ao enviar mensagem. Tente novamente.");
    }
  };

  return (
    <section id="contato" className="py-20 md:py-28">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Seu próximo case de sucesso <span className="gradient-text">começa aqui.</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg">
            Agende um diagnóstico de 15 minutos e encontre oportunidades imediatas de receita.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="glass-card rounded-2xl p-6 md:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-foreground/80 font-body mb-1.5">Nome</label>
              <input
                type="text"
                required
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground/80 font-body mb-1.5">Empresa</label>
              <input
                type="text"
                required
                value={form.empresa}
                onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Nome da empresa"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground/80 font-body mb-1.5">E-mail</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground/80 font-body mb-1.5">WhatsApp</label>
              <input
                type="tel"
                required
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="(00) 00000-0000"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground/80 font-body mb-1.5">Objetivo</label>
            <textarea
              required
              rows={3}
              value={form.objetivo}
              onChange={(e) => setForm({ ...form, objetivo: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              placeholder="Qual o principal desafio comercial da sua empresa?"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              className="flex-1 gradient-bg text-primary-foreground px-8 py-4 rounded-lg font-heading font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity glow-teal"
            >
              AGENDAR DIAGNÓSTICO
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="https://wa.me/5532984941759"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 border border-primary/40 text-primary px-8 py-4 rounded-lg font-heading font-semibold flex items-center justify-center gap-2 hover:bg-primary/10 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              FALAR PELO WHATSAPP
            </a>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default CTASection;
