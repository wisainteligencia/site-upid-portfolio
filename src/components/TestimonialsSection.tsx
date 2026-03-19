import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    text: "A UP iD transformou completamente nosso processo comercial. Em 3 meses, nossa previsibilidade de receita saiu do zero para um pipeline de R$ 1.2M.",
    name: "Carlos Mendes",
    role: "CEO — TechSolutions B2B",
  },
  {
    text: "Os dashboards e automações implementados nos deram clareza total sobre cada etapa do funil. O ciclo de vendas caiu 15% no primeiro trimestre.",
    name: "Ana Ferreira",
    role: "Diretora Comercial — SaaS Corp",
  },
  {
    text: "O ROI das campanhas triplicou após a otimização contínua da UP iD. Hoje, cada real investido retorna R$ 3,60.",
    name: "Roberto Lima",
    role: "Fundador — E-commerce Plus",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Voz de quem já passou pelo <span className="gradient-text">processo</span>
          </h2>
        </motion.div>

        <div className="relative glass-card rounded-2xl p-8 md:p-12">
          <Quote className="w-10 h-10 text-primary/30 mb-4" />

          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-lg md:text-xl text-foreground/90 font-body leading-relaxed mb-8">
              "{testimonials[current].text}"
            </p>
            <div>
              <p className="font-heading font-bold text-foreground">{testimonials[current].name}</p>
              <p className="text-sm text-muted-foreground font-body">{testimonials[current].role}</p>
            </div>
          </motion.div>

          <div className="flex gap-3 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
