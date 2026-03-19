import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const IntroSection = () => {
  return (
    <section id="servicos" className="py-20 md:py-28 bg-secondary/30">
      <div className="container max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Por que nossos resultados são{" "}
            <span className="gradient-text">diferentes</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg leading-relaxed mb-8">
            Na UP iD, não entregamos apenas projetos — entregamos{" "}
            <strong className="text-foreground">sistemas comerciais que funcionam</strong>. Aplicamos ciência de
            dados, automações inteligentes e atendimento humanizado para eliminar gargalos, reduzir o ciclo de
            vendas e aumentar a previsibilidade do faturamento.
          </p>
          <a
            href="#metodologia"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            Entenda nossa metodologia
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default IntroSection;
