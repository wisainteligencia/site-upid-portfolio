import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, ArrowRight, TrendingUp, CheckCircle } from "lucide-react";
import type { CaseData } from "./CasesGrid";

const methodologyLabels: Record<string, string> = {
  Descoberta: "Descoberta",
  Atração: "Atração",
  Consideração: "Consideração",
  Ação: "Ação",
  Apologia: "Apologia",
};

interface Props {
  data: CaseData;
  onClose: () => void;
}

const CaseModal = ({ data, onClose }: Props) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative glass-card rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 md:p-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Fechar"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 mb-3">
            {data.tags.map((t) => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary font-body font-medium">
                {t}
              </span>
            ))}
          </div>
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground">{data.title}</h3>
          <p className="text-muted-foreground font-body">{data.segment}</p>
        </div>

        {/* Problem */}
        <div className="mb-6">
          <h4 className="font-heading font-semibold text-foreground mb-2">O Problema</h4>
          <p className="text-muted-foreground font-body leading-relaxed">{data.details.problem}</p>
        </div>

        {/* KPIs Before */}
        <div className="mb-6">
          <h4 className="font-heading font-semibold text-foreground mb-3">Diagnóstico Inicial</h4>
          <div className="flex flex-wrap gap-2">
            {data.details.kpisBefore.map((k) => (
              <span key={k} className="text-xs px-3 py-1.5 rounded-lg bg-destructive/15 text-destructive font-body">
                {k}
              </span>
            ))}
          </div>
        </div>

        {/* Methodology steps */}
        <div className="mb-6">
          <h4 className="font-heading font-semibold text-foreground mb-3">Etapas Priorizadas</h4>
          <div className="flex flex-wrap gap-2">
            {data.details.steps.map((s) => (
              <span key={s} className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg gradient-bg text-primary-foreground font-body font-medium">
                <CheckCircle className="w-3.5 h-3.5" />
                {methodologyLabels[s] || s}
              </span>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="mb-6">
          <h4 className="font-heading font-semibold text-foreground mb-3">Ferramentas Utilizadas</h4>
          <div className="flex flex-wrap gap-2">
            {data.details.tools.map((t) => (
              <span key={t} className="text-xs px-3 py-1.5 rounded-lg bg-muted text-muted-foreground font-body">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Results table */}
        <div className="mb-8">
          <h4 className="font-heading font-semibold text-foreground mb-3">Resultados</h4>
          <div className="space-y-3">
            {data.details.results.map((r) => (
              <div key={r.label} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span className="text-sm text-muted-foreground font-body">{r.label}</span>
                <div className="flex items-center gap-3 text-sm font-body">
                  <span className="text-muted-foreground">{r.before}</span>
                  <ArrowRight className="w-4 h-4 text-primary" />
                  <span className="font-bold gradient-text flex items-center gap-1">
                    {r.after}
                    <TrendingUp className="w-3.5 h-3.5 text-primary" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <a
          href="#contato"
          onClick={onClose}
          className="w-full gradient-bg text-primary-foreground px-6 py-4 rounded-lg font-heading font-bold text-center flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          Quero resultado assim
          <ArrowRight className="w-5 h-5" />
        </a>
      </motion.div>
    </motion.div>
  );
};

export default CaseModal;
