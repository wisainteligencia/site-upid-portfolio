import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import type { CaseData } from "./CasesGrid";

interface Props {
  data: CaseData;
  index: number;
  onOpen: () => void;
}

const CaseCard = ({ data, index, onOpen }: Props) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={onOpen}
      className="glass-card rounded-xl p-6 cursor-pointer group hover:glow-teal transition-all duration-300 hover:-translate-y-1"
    >
      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {data.tags.map((tag) => (
          <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/15 text-primary font-body">
            {tag}
          </span>
        ))}
      </div>

      {/* Title */}
      <h3 className="font-heading text-xl font-bold text-foreground mb-1">{data.title}</h3>
      <p className="text-sm text-muted-foreground font-body mb-4">{data.segment}</p>

      {/* Challenge */}
      <p className="text-sm text-muted-foreground font-body mb-4 leading-relaxed">
        <strong className="text-foreground/80">Desafio:</strong> {data.challenge}
      </p>

      {/* Solutions */}
      <ul className="space-y-1.5 mb-6">
        {data.solutions.slice(0, 2).map((s, i) => (
          <li key={i} className="text-sm text-muted-foreground font-body flex items-start gap-2">
            <span className="gradient-text mt-0.5">▸</span>
            {s}
          </li>
        ))}
      </ul>

      {/* Metric highlight */}
      <div className="flex items-center justify-between border-t border-border/50 pt-4">
        <div>
          <p className="text-xs text-muted-foreground font-body uppercase tracking-wider">{data.metricLabel}</p>
          <p className="font-heading text-3xl font-bold gradient-text flex items-center gap-2">
            {data.metricValue}
            <TrendingUp className="w-5 h-5 text-primary" />
          </p>
        </div>
        <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
        </div>
      </div>
    </motion.div>
  );
};

export default CaseCard;
