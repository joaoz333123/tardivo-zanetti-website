const BlogPage = () => {
  return (
    <>
      {/* Page Header */}
      <section className="bg-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-primary">
            Insights de Engenharia e Gestão
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-gray-800 mb-4">
            Em Breve
          </h2>
          <p className="text-xl text-gray-600">
            Estamos preparando conteúdos e artigos sobre os desafios e as inovações na engenharia, gestão de projetos e tecnologia. Volte em breve para conferir!
          </p>
        </div>
      </section>
    </>
  );
};

export default BlogPage;
