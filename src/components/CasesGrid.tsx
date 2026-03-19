import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CaseCard from "./CaseCard";
import CaseModal from "./CaseModal";

export interface CaseData {
  id: number;
  title: string;
  segment: string;
  tags: string[];
  challenge: string;
  solutions: string[];
  metricLabel: string;
  metricValue: string;
  details: {
    problem: string;
    kpisBefore: string[];
    steps: string[];
    tools: string[];
    results: { label: string; before: string; after: string }[];
  };
}

const cases: CaseData[] = [
  {
    id: 1,
    title: "Diagnóstico e Auditoria Comercial",
    segment: "Serviços B2B",
    tags: ["Growth", "CRM", "Automação"],
    challenge: "Falta de visibilidade sobre onde a receita estava sendo perdida.",
    solutions: [
      "Mapeamento completo do processo comercial",
      "Identificação de gargalos e definição de KPIs estratégicos",
      "Implementação de dashboards em tempo real",
    ],
    metricLabel: "Receita Prevista",
    metricValue: "+12%",
    details: {
      problem:
        "A empresa não tinha clareza sobre os pontos de perda no funil comercial, resultando em decisões baseadas em intuição e desperdício de investimento.",
      kpisBefore: ["Receita imprevisível", "Sem dashboards", "Processo manual"],
      steps: ["Descoberta", "Atração", "Consideração"],
      tools: ["CRM HubSpot", "Dashboard BI", "Automações de e-mail"],
      results: [
        { label: "Receita Prevista (30d)", before: "R$ 433k", after: "R$ 485k" },
        { label: "Taxa de Conversão", before: "16.4%", after: "18.5%" },
        { label: "Pipeline Total", before: "R$ 1.14M", after: "R$ 1.2M" },
      ],
    },
  },
  {
    id: 2,
    title: "Ecossistema de Vendas Integrado",
    segment: "SaaS",
    tags: ["Automação", "IA", "CRM"],
    challenge: "Ciclo de vendas longo e baixa conversão com leads frios.",
    solutions: [
      "Configuração de CRM com automações avançadas",
      "Scripts de vendas otimizados para decisores",
      "Agente virtual 24/7 para qualificação",
    ],
    metricLabel: "Ciclo de Vendas",
    metricValue: "–15%",
    details: {
      problem:
        "O ciclo de vendas ultrapassava 45 dias, com baixa taxa de agendamento e reuniões marcadas com contatos sem poder de decisão.",
      kpisBefore: ["Ciclo > 45 dias", "Taxa agendamento < 10%", "Win rate 12%"],
      steps: ["Ação", "Consideração", "Atração"],
      tools: ["CRM Integrado", "Chatbot IA", "Automação de Sequências"],
      results: [
        { label: "Ciclo de Vendas", before: "45 dias", after: "38 dias" },
        { label: "Taxa de Agendamento", before: "10%", after: "22%" },
        { label: "Win Rate", before: "12%", after: "19%" },
      ],
    },
  },
  {
    id: 3,
    title: "Gestão Contínua e Otimização",
    segment: "E-commerce",
    tags: ["Growth", "Automação", "Branding"],
    challenge: "Instabilidade de receita e picos de esforço sem retorno sustentável.",
    solutions: [
      "Acompanhamento diário de métricas de performance",
      "Testes A/B contínuos em campanhas e landing pages",
      "Refinamento constante do funil para escalar resultados",
    ],
    metricLabel: "ROI",
    metricValue: "+200%",
    details: {
      problem:
        "A receita oscilava mês a mês sem padrão, campanhas geravam picos momentâneos sem sustentação, e o CAC crescia a cada trimestre.",
      kpisBefore: ["ROI inconsistente", "CAC crescente", "Sem testes A/B"],
      steps: ["Descoberta", "Atração", "Apologia"],
      tools: ["Google Analytics 4", "Meta Ads", "Landing Pages otimizadas", "CRM"],
      results: [
        { label: "ROI de Marketing", before: "1.2x", after: "3.6x" },
        { label: "Win Rate", before: "40%", after: "100%" },
        { label: "CAC", before: "R$ 120", after: "R$ 62" },
      ],
    },
  },
  {
    id: 4,
    title: "Aceleração de Unidade de Saúde",
    segment: "Saúde / Franquia",
    tags: ["Growth", "CRM", "Automação"],
    challenge: "Estagnação operacional e comercial em unidade recém-inaugurada com faturamento abaixo do esperado.",
    solutions: [
      "Implementação de cultura comercial na recepção e treinamento de vendas",
      "Criação do setor de Call Center do zero com metodologia de engajamento",
      "Gestão estratégica do corpo clínico e redução de custos operacionais",
    ],
    metricLabel: "Metas Batidas",
    metricValue: "100%",
    details: {
      problem:
        "A unidade enfrentava inércia pós-inauguração: recepção com perfil apenas administrativo, corpo clínico desalinhado, altos custos de insumos e taxa elevada de absenteísmo (No-Show).",
      kpisBefore: ["Faturamento estagnado", "Alta taxa de No-Show", "Recepção passiva"],
      steps: ["Criação de Call Center", "Pivotagem Comercial", "Strategic Sourcing"],
      tools: ["Metodologia de Confirmação Ativa", "Treinamento de Venda Consultiva", "Auditoria de Contratos", "CRM"],
      results: [
        { label: "Atingimento de Metas", before: "Inconsistente", after: "100%" },
        { label: "Absenteísmo", before: "Alto", after: "Redução Drástica" },
        { label: "Perfil da Recepção", before: "Administrativo", after: "Comercial/Vendas" },
      ],
    },
},
{
    id: 5,
    title: "Transformação Digital, Automação e Crescimento de Receita",
    segment: "Artesanato / E-commerce",
    tags: ["Growth", "Automação", "CRM"],
    challenge: "Dificuldade para expandir a base de clientes e escalar operações com baixa presença digital e processos manuais.",
    solutions: [
      "Implementação de marketing digital com gestão de redes sociais e campanhas patrocinadas",
      "Expansão para e-commerce com loja virtual para ampliar vendas regionais",
      "Implantação de sistema ERP para digitalizar pedidos, integrar comercial e produção",
      "Rotinas semanais de controle de produção e otimização logística",
      "Implementação comercial com CRM, metodologia de vendas, scripts e cadência de contatos",
    ],
    metricLabel: "Receita Anual",
    metricValue: "R$ 300.000",
    details: {
      problem:
        "Baixa presença digital, vendas limitadas ao mercado local, processos manuais, falta de controle integrado e ausência de pós-venda estruturado.",
      kpisBefore: [
        "Baixa captação digital",
        "Pedidos desorganizados",
        "Atrasos na produção",
        "Pouca retenção de clientes"
      ],
      steps: [
        "Marketing Digital",
        "E-commerce",
        "ERP",
        "Controle de Produção",
        "Metodologia Comercial"
      ],
      tools: [
        "Sistema ERP",
        "Plataformas de E-commerce",
        "Redes Sociais",
        "Ferramentas de Tráfego Pago",
        "CRM"
      ],
      results: [
        { label: "Receita Anual", before: "Baixa", after: "R$ 300.000 (1º ano)" },
        { label: "Escala de Vendas", before: "Local", after: "Regional e digital" },
        { label: "Produtividade", before: "Baixa", after: "Alta com processos automatizados" },
        { label: "Fidelização", before: "Pouca", after: "Aumento significativo" }
      ],
    },
}
];

const allTags = ["Todos", "Growth", "IA", "Automação", "CRM", "Branding"];

const CasesGrid = () => {
  const [activeTag, setActiveTag] = useState("Todos");
  const [selectedCase, setSelectedCase] = useState<CaseData | null>(null);

  const filtered = activeTag === "Todos" ? cases : cases.filter((c) => c.tags.includes(activeTag));

  return (
    <section id="portfolio" className="py-20 md:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Portfólio de <span className="gradient-text">Cases</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            Resultados reais de empresas que transformaram seu processo comercial com a UP iD.
          </p>
        </motion.div>

        {/* Filter tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all font-body ${
                activeTag === tag
                  ? "gradient-bg text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="wait">
            {filtered.map((c, i) => (
              <CaseCard key={c.id} data={c} index={i} onOpen={() => setSelectedCase(c)} />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCase && <CaseModal data={selectedCase} onClose={() => setSelectedCase(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default CasesGrid;
