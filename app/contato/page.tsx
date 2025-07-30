import { Mail, Phone, MapPin } from 'lucide-react';

const ContatoPage = () => {
  return (
    <>
      {/* Page Header */}
      <section className="bg-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-primary">
            Vamos Conversar
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mt-4">
            Estou à disposição para entender seus desafios e discutir como minhas soluções podem impulsionar seus projetos.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-brand-light py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Left Column: Contact Info */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="font-display text-3xl font-bold text-brand-primary mb-6">
                Informações de Contato
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Utilize o formulário ao lado ou, se preferir, entre em contato através de um dos canais abaixo.
              </p>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="bg-brand-primary text-white rounded-full p-3">
                    <Mail size={24} />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-display text-xl font-semibold text-gray-800">Email</h3>
                    <a href="mailto:contato@tardivozanetti.com.br" className="text-lg text-brand-accent hover:underline">
                      contato@tardivozanetti.com.br
                    </a>
                  </div>
                </div>
                <div className="flex items-center">
                   <div className="bg-brand-primary text-white rounded-full p-3">
                    <Phone size={24} />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-display text-xl font-semibold text-gray-800">Telefone</h3>
                    <a href="tel:+5511999999999" className="text-lg text-brand-accent hover:underline">
                      (11) 99999-9999
                    </a>
                  </div>
                </div>
                <div className="flex items-center">
                   <div className="bg-brand-primary text-white rounded-full p-3">
                    <MapPin size={24} />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-display text-xl font-semibold text-gray-800">Localização</h3>
                    <p className="text-lg text-gray-700">São Paulo, SP, Brasil</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="font-display text-3xl font-bold text-brand-primary mb-6">
                Envie uma Mensagem
              </h2>
              <form>
                <div className="mb-4">
                  <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Nome</label>
                  <input type="text" id="name" name="name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
                </div>
                <div className="mb-4">
                  <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email</label>
                  <input type="email" id="email" name="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
                </div>
                <div className="mb-4">
                  <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">Telefone</label>
                  <input type="tel" id="phone" name="phone" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Mensagem</label>
                  <textarea id="message" name="message" rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" required></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-accent hover:bg-orange-500 text-white font-bold py-3 px-6 rounded-lg text-lg transition-colors">
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContatoPage;
