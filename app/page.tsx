// FILE: app/page.tsx

import Image from "next/image";
import Link from "next/link";

// Reusable Icon component for this page
const Icon = ({ path }: { path: string }) => (
<svg className="w-12 h-12 mb-4 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={path} />
</svg>
);

export default function Home() {
return (
<>
{/* Hero Section */}
<section className="bg-white text-center py-20 md:py-28">
<div className="container mx-auto px-4">
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-primary leading-tight max-w-4xl mx-auto">
Engenharia de Alta Performance para Ativos Complexos: Maximizando Eficiência, Reduzindo Custos.
</h1>
<p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 font-sans">
Soluções especializadas em gestão de HVAC, Retrofit, Operações e Perícia Judicial para shoppings, aeroportos e grandes empreendimentos comerciais.
</p>
<Link href="/contato" className="mt-8 inline-block rounded-lg bg-brand-accent px-8 py-4 text-lg font-semibold text-white transition-transform hover:scale-105 shadow-lg">
Agende uma Análise Estratégica
</Link>
</div>
</section>

{/* Augmented Engineering Section */}
  <section className="bg-brand-light py-20 md:py-24">
    <div className="container mx-auto px-4 text-center">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-primary">
        Engenharia de Precisão, Potencializada por Tecnologia
      </h2>
      <p className="mt-4 max-w-3xl mx-auto text-gray-600 font-sans">
        Além da experiência de campo, utilizo Inteligência Artificial para criar ferramentas sob medida, transformando seus desafios operacionais em vantagem competitiva.
      </p>
      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
        <div className="flex flex-col items-center p-6">
          <Icon path="M9 17.25v-.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125v.375m-4.5 0h4.5m-4.5 0a2.25 2.25 0 01-2.25-2.25V6.75A2.25 2.25 0 016.75 4.5h10.5a2.25 2.25 0 012.25 2.25v8.25a2.25 2.25 0 01-2.25 2.25h-1.5m-1.5-1.5h-1.5" />
          <h3 className="font-display text-xl font-bold text-brand-primary">Consultoria de Engenharia Especializada</h3>
          <p className="mt-2 text-gray-600 font-sans">Análise profunda de sistemas de HVAC, Retrofit, Operações e Perícia Judicial, com foco em eficiência e conformidade.</p>
        </div>
        <div className="flex flex-col items-center p-6">
          <Icon path="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
          <h3 className="font-display text-xl font-bold text-brand-primary">Desenvolvimento de Ferramentas com IA</h3>
          <p className="mt-2 text-gray-600 font-sans">Criação de dashboards inteligentes e automações personalizadas para resolver seus problemas específicos de gestão e operação.</p>
        </div>
        <div className="flex flex-col items-center p-6">
          <Icon path="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-3.75-2.25M21 18l-3.75-2.25" />
          <h3 className="font-display text-xl font-bold text-brand-primary">Foco em Resultados Mensuráveis</h3>
          <p className="mt-2 text-gray-600 font-sans">Soluções que entregam ROI claro, com cases de redução de custos, otimização de CAPEX e aumento da eficiência operacional.</p>
        </div>
      </div>
    </div>
  </section>

  {/* Featured Projects Section */}
  <section className="bg-white py-20 md:py-24">
    <div className="container mx-auto px-4 text-center">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-primary">
        Projetos que Geram Resultados Mensuráveis
      </h2>
      <p className="mt-4 max-w-3xl mx-auto text-gray-600 font-sans">
        Conheça na prática como a engenharia estratégica e a tecnologia impactam o resultado de grandes ativos.
      </p>
      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="group rounded-lg border bg-white p-6 text-left shadow-sm transition-shadow hover:shadow-xl">
          <div className="aspect-video w-full rounded-md bg-gray-200 mb-6"></div>
          <h3 className="font-display text-xl font-bold text-brand-primary">Sistema de Gestão Financeira de Obras</h3>
          <p className="mt-2 text-gray-600 font-sans">Como um sistema customizado eliminou o caos financeiro e gerou uma economia de R$60.000/ano.</p>
          <Link href="/projetos" className="mt-4 inline-block text-brand-accent font-semibold transition-transform group-hover:translate-x-1">Ver Estudo de Caso →</Link>
        </div>
        <div className="group rounded-lg border bg-white p-6 text-left shadow-sm transition-shadow hover:shadow-xl">
          <div className="aspect-video w-full rounded-md bg-gray-200 mb-6"></div>
          <h3 className="font-display text-xl font-bold text-brand-primary">Plataforma de Gestão de Manutenção (PWA)</h3>
          <p className="mt-2 text-gray-600 font-sans">De 16 horas a 10 minutos: como um aplicativo web revolucionou a gestão de manutenção crítica.</p>
          <Link href="/projetos" className="mt-4 inline-block text-brand-accent font-semibold transition-transform group-hover:translate-x-1">Ver Estudo de Caso →</Link>
        </div>
        <div className="group rounded-lg border bg-white p-6 text-left shadow-sm transition-shadow hover:shadow-xl">
          <div className="aspect-video w-full rounded-md bg-gray-200 mb-6"></div>
          <h3 className="font-display text-xl font-bold text-brand-primary">Plataforma de Inteligência Pericial</h3>
          <p className="mt-2 text-gray-600 font-sans">Como uma ferramenta digital reduziu o risco processual e gerou uma economia de R$48.000/ano.</p>
          <Link href="/projetos" className="mt-4 inline-block text-brand-accent font-semibold transition-transform group-hover:translate-x-1">Ver Estudo de Caso →</Link>
        </div>
      </div>
    </div>
  </section>

  {/* About Me Section */}
  <section className="bg-brand-light py-20 md:py-24">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div className="aspect-[3/4] w-full max-w-sm mx-auto rounded-lg bg-gray-300 shadow-md">
        {/* Placeholder for Photo */}
      </div>
      <div className="text-left">
        <h2 className="font-display text-3xl font-bold text-brand-primary">O Engenheiro, Gestor e Inovador por Trás dos Resultados</h2>
        <p className="mt-6 text-gray-600 font-sans">Com mais de 15 anos de experiência, uno a precisão da engenharia de campo, a visão estratégica de negócios de MBAs pela FGV e USP, e a paixão por tecnologia para criar soluções que geram valor real. Meu objetivo é transformar seus desafios mais complexos em ativos de performance.</p>
        <p className="mt-4 text-gray-600 font-sans">Atuo como Perito Judicial no TJPR, aplicando o mais alto padrão de rigor técnico e ético em todos os projetos.</p>
        <Link href="/sobre" className="mt-8 inline-block rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white transition-transform hover:scale-105 shadow-md">
          Conheça minha trajetória
        </Link>
      </div>
    </div>
  </section>

  {/* Final CTA Section */}
  <section className="bg-brand-primary py-20 text-white text-center">
    <div className="container mx-auto px-4">
      <h2 className="font-display text-3xl md:text-4xl font-bold">Pronto para Transformar Sua Operação?</h2>
      <p className="mt-4 max-w-2xl mx-auto font-sans">Vamos conversar sobre como a engenharia estratégica e as soluções de IA personalizadas podem reduzir seus custos e aumentar a eficiência dos seus ativos.</p>
      <Link href="/contato" className="mt-8 inline-block rounded-lg bg-brand-accent px-8 py-4 text-lg font-semibold text-white transition-transform hover:scale-105 shadow-lg">
        Entre em Contato
      </Link>
    </div>
  </section>
</>
);
}
