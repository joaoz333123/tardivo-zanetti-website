import { Check } from 'lucide-react';

const ServiceCard = ({ title, description, deliverables }: { title: string; description: string; deliverables: string[] }) => (
  <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
    <h3 className="font-display text-2xl font-bold text-brand-primary mb-4">{title}</h3>
    <p className="text-gray-600 mb-6">{description}</p>
    <h4 className="font-display text-lg font-semibold text-brand-primary mb-3">Principais Entregáveis:</h4>
    <ul className="space-y-2">
      {deliverables.map((item, index) => (
        <li key={index} className="flex items-start">
          <Check className="text-brand-accent w-5 h-5 mr-3 mt-1 flex-shrink-0" />
          <span className="text-gray-700">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ServicosPage = () => {
  const services = [
    {
      title: "Consultoria de Engenharia Estratégica",
      description: "Análise aprofundada dos seus desafios de engenharia para fornecer soluções que otimizem custos, prazos e qualidade, alinhadas aos seus objetivos de negócio.",
      deliverables: [
        "Diagnóstico Técnico e Análise de Viabilidade",
        "Pareceres Técnicos e Laudos Especializados",
        "Planejamento Estratégico de Projetos",
        "Análise de Riscos e Planos de Mitigação",
      ],
    },
    {
      title: "Desenvolvimento de Ferramentas com IA",
      description: "Criação de software customizado e dashboards inteligentes que transformam dados complexos em insights acionáveis, automatizando processos e prevendo cenários.",
      deliverables: [
        "Dashboards de BI com Análise Preditiva",
        "Sistemas de Gestão Financeira (SGF)",
        "Plataformas de Gerenciamento de Metas (PGM)",
        "Automação de Relatórios e Processos",
      ],
    },
    {
      title: "Gestão e Fiscalização de Obras",
      description: "Acompanhamento rigoroso da execução de obras para garantir a conformidade com o projeto, o cronograma e os padrões de qualidade, assegurando a integridade do seu investimento.",
      deliverables: [
        "Planejamento e Controle Físico-Financeiro",
        "Relatórios de Acompanhamento e Status Reports",
        "Gestão de Contratos e Suprimentos",
        "Controle de Qualidade e Segurança do Trabalho",
      ],
    },
    {
      title: "Otimização de Ativos Industriais",
      description: "Análise de performance e implementação de melhorias em ativos e processos industriais para aumentar a eficiência, reduzir custos operacionais e maximizar a vida útil dos equipamentos.",
      deliverables: [
        "Mapeamento e Otimização de Processos (BPM)",
        "Análise de Causa Raiz (RCA) de Falhas",
        "Implementação de Manutenção Preditiva",
        "Estudos de Eficiência Energética",
      ],
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="bg-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-primary">
            Soluções de Engenharia para um Mundo Complexo
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mt-4">
            Combinamos expertise técnica e inovação tecnológica para entregar resultados mensuráveis e impulsionar o sucesso dos seus projetos.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-brand-light py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                deliverables={service.deliverables}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicosPage;
