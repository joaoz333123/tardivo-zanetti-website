// FILE: app/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-white text-center py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-[#0D2C4D] leading-tight">
            Engenharia de Alta Performance para Ativos Complexos: Maximizando Eficiência, Reduzindo Custos.
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            Soluções especializadas em gestão de HVAC, Retrofit, Operações e Perícia Judicial para shoppings, aeroportos e grandes empreendimentos comerciais.
          </p>
          <Link href="/contato" className="mt-8 inline-block rounded-lg bg-[#D97706] px-8 py-4 text-lg font-semibold text-white transition-transform hover:scale-105">
            Agende uma Análise Estratégica
          </Link>
        </div>
      </section>

      {/* Augmented Engineering Section */}
      <section className="bg-[#F4F6F8] py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D2C4D]">
            Engenharia de Precisão, Potencializada por Tecnologia
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Além da experiência de campo, utilizo Inteligência Artificial para criar ferramentas sob medida, transformando seus desafios operacionais em vantagem competitiva.
          </p>
          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
            {/* Feature Card 1 */}
            <div className="flex flex-col items-center">
              <h3 className="text-xl font-bold text-[#0D2C4D]">Consultoria de Engenharia Especializada</h3>
              <p className="mt-2 text-gray-600">Análise profunda de sistemas de HVAC, Retrofit, Operações e Perícia Judicial, com foco em eficiência e conformidade.</p>
            </div>
            {/* Feature Card 2 */}
            <div className="flex flex-col items-center">
              <h3 className="text-xl font-bold text-[#0D2C4D]">Desenvolvimento de Ferramentas com IA</h3>
              <p className="mt-2 text-gray-600">Criação de dashboards inteligentes e automações personalizadas para resolver seus problemas específicos de gestão e operação.</p>
            </div>
            {/* Feature Card 3 */}
            <div className="flex flex-col items-center">
              <h3 className="text-xl font-bold text-[#0D2C4D]">Foco em Resultados Mensuráveis</h3>
              <p className="mt-2 text-gray-600">Soluções que entregam ROI claro, com cases de redução de custos, otimização de CAPEX e aumento da eficiência operacional.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="bg-white py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D2C4D]">
            Projetos que Geram Resultados Mensuráveis
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Conheça na prática como a engenharia estratégica e a tecnologia impactam o resultado de grandes ativos.
          </p>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Project Card 1 */}
            <div className="rounded-lg border bg-gray-50 p-6 text-left shadow-sm">
              <div className="aspect-video w-full rounded-md bg-gray-200 mb-4"></div>
              <h3 className="text-xl font-bold text-[#0D2C4D]">Sistema de Gestão Financeira de Obras</h3>
              <p className="mt-2 text-sm text-gray-600">Como um sistema customizado eliminou o caos financeiro e gerou uma economia de R$60.000/ano.</p>
              <Link href="/projetos" className="mt-4 inline-block text-[#D97706] font-semibold">Ver Estudo de Caso →</Link>
            </div>
            {/* Project Card 2 */}
            <div className="rounded-lg border bg-gray-50 p-6 text-left shadow-sm">
              <div className="aspect-video w-full rounded-md bg-gray-200 mb-4"></div>
              <h3 className="text-xl font-bold text-[#0D2C4D]">Plataforma de Gestão de Manutenção (PWA)</h3>
              <p className="mt-2 text-sm text-gray-600">De 16 horas a 10 minutos: como um aplicativo web revolucionou a gestão de manutenção crítica.</p>
              <Link href="/projetos" className="mt-4 inline-block text-[#D97706] font-semibold">Ver Estudo de Caso →</Link>
            </div>
            {/* Project Card 3 */}
            <div className="rounded-lg border bg-gray-50 p-6 text-left shadow-sm">
              <div className="aspect-video w-full rounded-md bg-gray-200 mb-4"></div>
              <h3 className="text-xl font-bold text-[#0D2C4D]">Plataforma de Inteligência Pericial</h3>
              <p className="mt-2 text-sm text-gray-600">Como uma ferramenta digital reduziu o risco processual e gerou uma economia de R$48.000/ano.</p>
              <Link href="/projetos" className="mt-4 inline-block text-[#D97706] font-semibold">Ver Estudo de Caso →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="bg-[#F4F6F8] py-20 md:py-24">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[3/4] w-full max-w-md mx-auto rounded-lg bg-gray-300">
            {/* Placeholder for Photo */}
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[#0D2C4D]">O Engenheiro, Gestor e Inovador por Trás dos Resultados</h2>
            <p className="mt-4 text-gray-600">Com mais de 15 anos de experiência, uno a precisão da engenharia de campo, a visão estratégica de negócios de MBAs pela FGV e USP, e a paixão por tecnologia para criar soluções que geram valor real. Meu objetivo é transformar seus desafios mais complexos em ativos de performance.</p>
            <p className="mt-4 text-gray-600">Atuo como Perito Judicial no TJPR, aplicando o mais alto padrão de rigor técnico e ético em todos os projetos.</p>
            <Link href="/sobre" className="mt-6 inline-block rounded-lg bg-[#0D2C4D] px-6 py-3 font-semibold text-white transition-transform hover:scale-105">
              Conheça minha trajetória
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-[#0D2C4D] py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold">Pronto para Transformar Sua Operação?</h2>
          <p className="mt-4 max-w-2xl mx-auto">Vamos conversar sobre como a engenharia estratégica e as soluções de IA personalizadas podem reduzir seus custos e aumentar a eficiência dos seus ativos.</p>
          <Link href="/contato" className="mt-8 inline-block rounded-lg bg-[#D97706] px-8 py-4 text-lg font-semibold text-white transition-transform hover:scale-105">
            Entre em Contato
          </Link>
        </div>
      </section>
    </>
  );
}
