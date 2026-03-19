import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="container relative z-10 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-foreground">
            Resultados que comprovam a{" "}
            <span className="gradient-text">ciência da jornada de compras.</span>
          </h1>

          <h2 className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
            Cada case é a aplicação real da nossa metodologia em 5 etapas — transformando dados e
            comportamento em receita previsível.
          </h2>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="gradient-bg gradient-bg-hover text-primary-foreground px-8 py-4 rounded-lg font-heading font-bold text-base flex items-center justify-center gap-2 transition-all hover:shadow-lg glow-teal"
            >
              AGENDAR DIAGNÓSTICO GRATUITO
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#portfolio"
              className="border border-primary/40 text-primary px-8 py-4 rounded-lg font-heading font-semibold text-base flex items-center justify-center gap-2 hover:bg-primary/10 transition-all"
            >
              <Play className="w-4 h-4" />
              VER PORTFÓLIO COMPLETO
            </a>
          </div>

          <p className="mt-6 text-muted-foreground text-sm font-body">
            Sessão estratégica de 15 minutos — sem custos.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
