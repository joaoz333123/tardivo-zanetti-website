import Image from 'next/image';

const FeatureIcon = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-[#0D2C4D] text-white rounded-full p-3 mb-4 inline-flex">
    {children}
  </div>
);

const GlobeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const CodeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const TargetIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);


export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="container mx-auto flex items-center justify-center text-center py-20 px-4">
        <h1 className="text-4xl md:text-5xl font-bold max-w-4xl leading-tight">
          Engenharia de Alta Performance para Ativos Complexos: Maximizando
          Eficiência, Reduzindo Custos.
        </h1>
      </section>

      {/* Augmented Engineering Features Section */}
      <section className="bg-[#F4F6F8] py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Engenharia de Precisão, Potencializada por Tecnologia
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Unimos a expertise da engenharia consultiva com o poder da inteligência artificial para otimizar seus projetos e operações, garantindo resultados superiores e mensuráveis.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <FeatureIcon><GlobeIcon /></FeatureIcon>
              <h3 className="text-2xl font-bold mb-2">Consultoria de Engenharia Especializada</h3>
              <p className="text-gray-600">
                Análises técnicas aprofundadas e soluções de engenharia para desafios complexos em grandes obras e ativos industriais.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <FeatureIcon><CodeIcon /></FeatureIcon>
              <h3 className="text-2xl font-bold mb-2">Desenvolvimento de Ferramentas com IA</h3>
              <p className="text-gray-600">
                Criação de softwares e dashboards personalizados que utilizam IA para prever cenários, otimizar processos e automatizar tarefas.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <FeatureIcon><TargetIcon /></FeatureIcon>
              <h3 className="text-2xl font-bold mb-2">Foco em Resultados Mensuráveis</h3>
              <p className="text-gray-600">
                Nosso compromisso é com a entrega de valor tangível, com indicadores claros de performance, redução de custos e aumento de eficiência.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Projetos que Geram Resultados Mensuráveis
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Conheça alguns dos projetos onde nossa abordagem inovadora fez a diferença.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* Project 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <Image
                src="https://via.placeholder.com/400x250/0D2C4D/FFFFFF?text=SGF-Obras"
                alt="Projeto SGF-Obras"
                width={400}
                height={250}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">SGF-Obras</h3>
                <p className="text-gray-600 mb-4">
                  Sistema de Gestão Financeira para grandes obras, centralizando o controle de custos e projeções.
                </p>
                <a href="#" className="text-[#D97706] font-bold hover:underline">
                  Ver Estudo de Caso
                </a>
              </div>
            </div>
            {/* Project 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <Image
                src="https://via.placeholder.com/400x250/0D2C4D/FFFFFF?text=PGM"
                alt="Projeto PGM"
                width={400}
                height={250}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">PGM</h3>
                <p className="text-gray-600 mb-4">
                  Plataforma de Gerenciamento de Metas que alinha as equipes aos objetivos estratégicos da empresa.
                </p>
                <a href="#" className="text-[#D97706] font-bold hover:underline">
                  Ver Estudo de Caso
                </a>
              </div>
            </div>
            {/* Project 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <Image
                src="https://via.placeholder.com/400x250/0D2C4D/FFFFFF?text=GIP"
                alt="Projeto GIP"
                width={400}
                height={250}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">GIP</h3>
                <p className="text-gray-600 mb-4">
                  Gestão Integrada de Processos para otimização de fluxos de trabalho e aumento da produtividade.
                </p>
                <a href="#" className="text-[#D97706] font-bold hover:underline">
                  Ver Estudo de Caso
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Summary Section */}
      <section className="bg-[#F4F6F8] py-20 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <Image
              src="https://via.placeholder.com/400x400/0D2C4D/FFFFFF?text=Foto+Profissional"
              alt="Foto Profissional"
              width={400}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              O Engenheiro, Gestor e Inovador por Trás da Transformação
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Com mais de uma década de experiência em engenharia de alta complexidade e gestão de projetos, minha missão é aplicar uma visão estratégica e inovadora para resolver os desafios mais exigentes da indústria. Acredito que a tecnologia é a maior aliada da engenharia moderna.
            </p>
            <a
              href="/sobre"
              className="bg-transparent border-2 border-[#0D2C4D] text-[#0D2C4D] font-bold py-3 px-6 rounded hover:bg-[#0D2C4D] hover:text-white transition-colors"
            >
              Conheça minha trajetória
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-[#0D2C4D] text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Pronto para Transformar Sua Operação?
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Vamos conversar sobre como a engenharia aumentada pode levar seus projetos a um novo patamar de eficiência e controle.
          </p>
          <a
            href="/contato"
            className="bg-[#D97706] hover:bg-orange-500 text-white font-bold py-4 px-8 rounded-lg text-xl transition-colors"
          >
            Entre em Contato
          </a>
        </div>
      </section>
    </>
  );
}
