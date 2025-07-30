import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

const SobrePage = () => {
  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-light py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-primary">
            Engenharia que Gera Valor e Segurança
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto py-20 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl font-bold text-brand-primary mb-6">
              Minha Trajetória Profissional
            </h2>
            <div className="space-y-6 text-lg text-gray-700">
              <p>
                Com mais de 12 anos de experiência na vanguarda da engenharia e gestão de projetos, minha carreira foi forjada em ambientes de alta complexidade, como a construção de submarinos e grandes obras de infraestrutura. Essa jornada me proporcionou uma visão única sobre a importância de integrar a engenharia tradicional com as mais avançadas ferramentas de gestão e tecnologia.
              </p>
              <p>
                Iniciei minha trajetória em estaleiros, onde a precisão e a segurança não são apenas requisitos, mas a base de todo o trabalho. Fui responsável pelo planejamento e controle de projetos multimilionários, gerenciando equipes multidisciplinares e garantindo a entrega de resultados dentro de cronogramas e orçamentos rigorosos. Foi nesse cenário que percebi o imenso potencial da tecnologia para otimizar processos, mitigar riscos e, acima de tudo, aumentar a eficiência.
              </p>
              <p>
                A transição para o desenvolvimento de software e a aplicação de inteligência artificial foi um passo natural. Fundei a Tardivo Zanetti com o propósito de levar essa mentalidade inovadora para um espectro mais amplo de clientes. Hoje, nosso foco é desenvolver soluções de &quot;Engenharia Aumentada&quot; — uma abordagem que une a sólida base da engenharia consultiva com o poder dos dados e da automação para criar sistemas de gestão inteligentes e dashboards que oferecem clareza e controle sem precedentes.
              </p>
              <p>
                Seja otimizando o fluxo de trabalho em uma indústria ou gerenciando as finanças de uma grande obra, minha missão é sempre a mesma: transformar dados brutos em decisões estratégicas e entregar resultados que não apenas atendam, mas superem as expectativas.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <aside>
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <Image
                src="https://via.placeholder.com/400x400/0D2C4D/FFFFFF?text=Foto+Profissional"
                alt="Foto Profissional"
                width={400}
                height={400}
                className="rounded-lg mb-6 w-full"
              />
              <blockquote className="border-l-4 border-brand-accent pl-4 italic text-gray-600">
                &quot;Minha missão é aplicar uma visão estratégica e inovadora para resolver os desafios mais exigentes da indústria, usando a tecnologia como a maior aliada da engenharia moderna.&quot;
              </blockquote>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-display text-2xl font-bold text-brand-primary mb-4">
                Credenciais e Formação
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="text-brand-accent w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                  <span>Engenheiro Mecânico - Universidade Federal de Itajubá (UNIFEI)</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-brand-accent w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                  <span>MBA em Gestão de Projetos - Fundação Getulio Vargas (FGV)</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-brand-accent w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                  <span>Especialização em Data Science e IA - Digital House</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-brand-accent w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                  <span>Certificação PMP® (Project Management Professional)</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default SobrePage;
