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
    </main>
  );
}
