import { motion } from "framer-motion";
import { Search, Magnet, MessageCircle, Zap, Heart } from "lucide-react";

const steps = [
  {
    icon: <Search className="w-6 h-6" />,
    title: "Descoberta",
    desc: "Identificamos sinais de intenção com dados.",
    metric: "+40% precisão na segmentação",
  },
  {
    icon: <Magnet className="w-6 h-6" />,
    title: "Atração",
    desc: "Conteúdo de valor e segmentação por intenção.",
    metric: "+60% tráfego qualificado",
  },
  {
    icon: <MessageCircle className="w-6 h-6" />,
    title: "Consideração",
    desc: "Nutrição automatizada e pré-venda com foco em fit.",
    metric: "+22% taxa de agendamento",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Ação",
    desc: "Conversão humanizada, scripts e otimização de propostas.",
    metric: "+35% win-rate",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Apologia",
    desc: "Onboarding e programas de indicação para CAC zero.",
    metric: "–50% CAC via indicação",
  },
];

const MethodologySection = () => {
  return (
    <section id="metodologia" className="py-20 md:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Por que funciona — nossa metodologia em{" "}
            <span className="gradient-text">5 etapas</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 text-center relative group hover:glow-teal transition-all duration-300"
            >
              {/* Step number */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full gradient-bg flex items-center justify-center text-xs font-bold text-primary-foreground font-heading">
                {i + 1}
              </div>

              <div className="w-12 h-12 mx-auto mb-4 mt-2 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
                {step.icon}
              </div>
              <h3 className="font-heading font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground font-body mb-3">{step.desc}</p>
              <p className="text-xs font-semibold gradient-text font-body">{step.metric}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
