export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      {/* Hero Section */}
      <section className="container mx-auto flex flex-col items-center justify-center text-center py-20 px-4">
        <h1 className="text-4xl md:text-5xl font-bold max-w-4xl leading-tight font-poppins">
          Engenharia de Alta Performance para Ativos Complexos: Maximizando
          Eficiência, Reduzindo Custos.
        </h1>
        <h2 className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto my-8 font-inter">
          Unimos a expertise da engenharia consultiva com o poder da
          inteligência artificial para otimizar seus projetos e operações,
          garantindo resultados superiores e mensuráveis.
        </h2>
        <a
          href="/contato"
          className="bg-[#D97706] hover:bg-orange-500 text-white font-bold py-4 px-8 rounded-lg text-xl transition-colors"
        >
          Agende uma Análise Estratégica
        </a>
      </section>

      {/* Augmented Engineering Section */}
      <section className="bg-[#F4F6F8] py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins">
            Engenharia de Precisão, Potencializada por Tecnologia
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12 font-inter">
            Unimos a expertise da engenharia consultiva com o poder da
            inteligência artificial para entregar soluções sob medida que elevam
            a performance e a segurança dos seus ativos.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* Feature Card 1 */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#D97706] text-white mb-4">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 2v1m0 2v1m0 2v1m-6-6h12"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 font-poppins">
                Consultoria de Engenharia Especializada
              </h3>
              <p className="text-gray-600 font-inter">
                Nossa equipe de engenheiros seniores oferece análises aprofundadas e soluções técnicas para os desafios mais complexos em integridade de ativos, otimização de processos e gestão de projetos.
              </p>
            </div>
            {/* Feature Card 2 */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#D97706] text-white mb-4">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.414 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 font-poppins">
                Desenvolvimento de Ferramentas com IA
              </h3>
              <p className="text-gray-600 font-inter">
                Criamos ferramentas e dashboards inteligentes que automatizam análises, preveem falhas e fornecem insights em tempo real, transformando dados brutos em decisões estratégicas.
              </p>
            </div>
            {/* Feature Card 3 */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#D97706] text-white mb-4">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 font-poppins">
                Foco em Resultados Mensuráveis
              </h3>
              <p className="text-gray-600 font-inter">
                Nosso compromisso é com o impacto real no seu negócio. Medimos nosso sucesso pela redução de custos operacionais, aumento da eficiência e maximização da vida útil dos seus ativos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="bg-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins">
            Projetos que Geram Resultados Mensuráveis
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12 font-inter">
            Conheça na prática como a engenharia estratégica e a tecnologia
            impactam a eficiência e o resultado de ativos complexos.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* Project Card 1 */}
            <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
              <div className="bg-gray-300 aspect-video"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 font-poppins">
                  Sistema de Gestão Financeira de Obras
                </h3>
                <p className="text-gray-600 font-inter mb-4">
                  Como um sistema customizado eliminou o caos financeiro e gerou
                  uma economia de R$60.000/ano.
                </p>
                <a
                  href="#"
                  className="bg-[#D97706] hover:bg-orange-500 text-white font-bold py-2 px-4 rounded transition-colors"
                >
                  Ver Estudo de Caso
                </a>
              </div>
            </div>
            {/* Project Card 2 */}
            <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
              <div className="bg-gray-300 aspect-video"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 font-poppins">
                  Plataforma de Gestão de Manutenção (PWA)
                </h3>
                <p className="text-gray-600 font-inter mb-4">
                  De 16 horas a 10 minutos: como um aplicativo web revolucionou a
                  gestão de manutenção crítica.
                </p>
                <a
                  href="#"
                  className="bg-[#D97706] hover:bg-orange-500 text-white font-bold py-2 px-4 rounded transition-colors"
                >
                  Ver Estudo de Caso
                </a>
              </div>
            </div>
            {/* Project Card 3 */}
            <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
              <div className="bg-gray-300 aspect-video"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 font-poppins">
                  Plataforma de Inteligência Pericial
                </h3>
                <p className="text-gray-600 font-inter mb-4">
                  Como uma ferramenta digital reduziu o risco processual e gerou
                  uma economia de R$48.000/ano em eficiência.
                </p>
                <a
                  href="#"
                  className="bg-[#D97706] hover:bg-orange-500 text-white font-bold py-2 px-4 rounded transition-colors"
                >
                  Ver Estudo de Caso
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="bg-[#F4F6F8] py-20 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <div className="w-full h-auto bg-gray-300 rounded-lg aspect-[3/4]"></div>

          {/* Text Column */}
          <div className="text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins">
              O Engenheiro, Gestor e Inovador por Trás dos Resultados
            </h2>
            <p className="text-lg text-gray-600 mb-8 font-inter">
              Com mais de 15 anos de experiência, uno a precisão da engenharia
              de campo, a visão estratégica de negócios de MBAs pela FGV e USP,
              e a paixão por tecnologia para criar soluções que geram valor
              real. Minha abordagem combina análise técnica aprofundada com o
              desenvolvimento de ferramentas digitais e dashboards inteligentes,
              sempre com foco em otimizar processos, reduzir custos e maximizar
              a eficiência dos seus ativos.
            </p>
            <a
              href="/sobre"
              className="bg-transparent hover:bg-[#D97706] text-[#D97706] font-bold hover:text-white py-3 px-6 border border-[#D97706] rounded-lg transition-colors"
            >
              Conheça minha trajetória
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-[#0D2C4D] text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-poppins">
            Pronto para Transformar Sua Operação?
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 font-inter">
            Vamos conversar sobre como a engenharia estratégica e as soluções de
            IA personalizadas podem reduzir seus custos, aumentar a eficiência e
            preparar seus ativos para o futuro.
          </p>
          <a
            href="/contato"
            className="bg-[#D97706] hover:bg-orange-500 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors"
          >
            Entre em Contato
          </a>
        </div>
      </section>
    </main>
  );
}
