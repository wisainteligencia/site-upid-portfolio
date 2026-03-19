import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { DollarSign, Users, TrendingUp, Clock } from "lucide-react";

interface CounterProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  label: string;
  icon: React.ReactNode;
}

const Counter = ({ end, prefix = "", suffix = "", duration = 2000, label, icon }: CounterProps) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const steps = 60;
    const increment = end / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [started, end, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="w-14 h-14 mx-auto mb-4 rounded-xl gradient-bg flex items-center justify-center">
        {icon}
      </div>
      <p className="font-heading text-3xl md:text-4xl font-bold text-foreground">
        {prefix}
        {count.toLocaleString("pt-BR")}
        {suffix}
      </p>
      <p className="text-sm text-muted-foreground font-body mt-2">{label}</p>
    </div>
  );
};

const MetricsSection = () => {
  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Números que <span className="gradient-text">impulsionam decisões</span>
          </h2>
          <p className="text-muted-foreground font-body">
            Painel consolidado dos impactos reais nos nossos clientes.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <Counter
            end={1200}
            prefix="R$ "
            suffix="k"
            label="Receita Gerada"
            icon={<DollarSign className="w-6 h-6 text-primary-foreground" />}
          />
          <Counter
            end={3500}
            suffix="+"
            label="Leads Qualificados via IA"
            icon={<Users className="w-6 h-6 text-primary-foreground" />}
          />
          <Counter
            end={35}
            suffix="%"
            prefix="+"
            label="Aumento Médio de Conversão"
            icon={<TrendingUp className="w-6 h-6 text-primary-foreground" />}
          />
          <Counter
            end={15}
            suffix="%"
            prefix="–"
            label="Ciclo de Vendas Reduzido"
            icon={<Clock className="w-6 h-6 text-primary-foreground" />}
          />
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
