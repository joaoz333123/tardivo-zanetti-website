import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#0D2C4D] text-white">
      <div className="container mx-auto p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Tardivo Zanetti</h3>
            <p className="text-gray-400">
              Engenharia de Alta Performance para Ativos Complexos.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/sobre" className="hover:text-gray-300">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="hover:text-gray-300">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/projetos" className="hover:text-gray-300">
                  Projetos
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-gray-300">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-gray-300">
                  Contato
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Contato</h3>
            <p className="text-gray-400">Email: contato@tardivozanetti.com.br</p>
            <p className="text-gray-400">Telefone: (11) 99999-9999</p>
            <p className="text-gray-400">
              Endereço: São Paulo, SP, Brasil
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-4 text-center text-gray-500">
          <p>© 2025 Tardivo Zanetti. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
