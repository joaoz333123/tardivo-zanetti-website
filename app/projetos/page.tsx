import Image from 'next/image';

const ProjectCard = ({ title, imageUrl, problem, solution, results }: { title: string; imageUrl: string; problem: string; solution: string; results: string; }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-12 transition-transform duration-300 ease-in-out hover:-translate-y-2">
    <Image
      src={imageUrl}
      alt={`Estudo de Caso do Projeto ${title}`}
      width={800}
      height={400}
      className="w-full h-64 object-cover"
    />
    <div className="p-8">
      <h3 className="font-display text-3xl font-bold text-brand-primary mb-6">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <div>
          <h4 className="font-display text-xl font-bold text-brand-accent mb-2">Problema</h4>
          <p className="text-gray-700">{problem}</p>
        </div>
        <div>
          <h4 className="font-display text-xl font-bold text-brand-accent mb-2">Solução</h4>
          <p className="text-gray-700">{solution}</p>
        </div>
        <div>
          <h4 className="font-display text-xl font-bold text-brand-accent mb-2">Resultados</h4>
          <p className="text-gray-700">{results}</p>
        </div>
      </div>
    </div>
  </div>
);

const ProjetosPage = () => {
  const projects = [
    {
      title: "SGF-Obras: Sistema de Gestão Financeira para Construção Civil",
      imageUrl: "https://via.placeholder.com/800x400/0D2C4D/FFFFFF?text=SGF-Obras",
      problem: "Uma grande construtora enfrentava dificuldades no controle financeiro de múltiplas obras simultâneas, resultando em estouros de orçamento e falta de visibilidade sobre os custos reais.",
      solution: "Desenvolvemos um sistema web centralizado que automatiza o registro de despesas, controla o fluxo de caixa por projeto e gera relatórios preditivos usando IA para antecipar desvios.",
      results: "Redução de 15% nos custos imprevistos, aumento de 90% na precisão das projeções financeiras e centralização completa do controle de custos.",
    },
    {
      title: "PGM: Plataforma de Gerenciamento de Metas para Indústria",
      imageUrl: "https://via.placeholder.com/800x400/0D2C4D/FFFFFF?text=PGM",
      problem: "Uma empresa do setor industrial tinha dificuldade em alinhar as metas da equipe com os objetivos estratégicos da companhia, levando a uma baixa performance e desengajamento.",
      solution: "Criamos uma plataforma interativa onde as metas são desdobradas do nível estratégico ao operacional, com dashboards que monitoram o progresso em tempo real e facilitam o feedback.",
      results: "Aumento de 25% no atingimento de metas estratégicas, melhoria de 40% na clareza dos objetivos para as equipes e otimização da comunicação interna.",
    },
    {
      title: "GIP: Gestão Integrada de Processos para o Setor de Energia",
      imageUrl: "https://via.placeholder.com/800x400/0D2C4D/FFFFFF?text=GIP",
      problem: "Uma companhia de energia lidava com processos manuais e desconexos para a gestão de ativos, resultando em ineficiência, erros operacionais e altos custos de manutenção.",
      solution: "Implementamos uma solução de BPM (Business Process Management) integrada a sensores IoT para monitorar a saúde dos ativos, automatizar ordens de serviço e otimizar a manutenção.",
      results: "Redução de 30% no tempo de inatividade dos ativos, diminuição de 20% nos custos de manutenção corretiva e aumento da vida útil dos equipamentos em 15%.",
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="bg-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-primary">
            Estudos de Caso: Engenharia Aplicada a Resultados
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mt-4">
            Explore como nossa abordagem inovadora resolveu desafios complexos e gerou valor tangível para nossos clientes.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="bg-brand-light py-20 px-4">
        <div className="container mx-auto">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              imageUrl={project.imageUrl}
              problem={project.problem}
              solution={project.solution}
              results={project.results}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default ProjetosPage;
